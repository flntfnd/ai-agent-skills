# Performance and Lifecycle (Web)

Motion that works in a demo and fails over an afternoon: animations running below the fold, loops that never stop, a WebGL context the browser took back, listeners stacking up on every route change. This is how to keep animated pages cheap while they run and clean when they go away, and how to prove both. The APIs for building the motion are in [web-css-transitions.md](web-css-transitions.md), [gsap.md](gsap.md), and [threejs-core.md](threejs-core.md).

## Contents

- [Measure First](#measure-first)
- [Pause What Can't Be Seen](#pause-what-cant-be-seen)
- [The First Frame and Fallbacks](#the-first-frame-and-fallbacks)
- [WebGL Context Loss](#webgl-context-loss)
- [Teardown](#teardown)
- [Verify](#verify)

## Measure First

Don't optimize from the source. Find out what's actually running, at the top of the page, the middle, the footer, and at a mobile width.

```javascript
// Paste in the console at each scroll position.
const running = document.getAnimations().filter((animation) => animation.playState === "running");
const offscreen = running.filter((animation) => {
    const target = animation.effect?.target;
    if (!target) return false;
    const rect = target.getBoundingClientRect();
    return rect.bottom < 0 || rect.top > window.innerHeight;
});
console.table({ running: running.length, offscreen: offscreen.length });
```

`document.getAnimations()` returns CSS animations, CSS transitions, and Web Animations, including the ones on `::before` and `::after`, which are easy to miss in the source. GSAP tweens and `requestAnimationFrame` loops don't appear there. For those, record a few seconds in the browser's performance panel with the page scrolled to the footer: any script work or paint in a frame where nothing visible is moving is a loop that should be stopped.

## Pause What Can't Be Seen

`requestAnimationFrame` stops in a hidden tab. It doesn't stop for content scrolled out of view, and neither do CSS animations. Both keep costing CPU, GPU, and battery for pixels nobody sees.

**CSS animations.** Mark sections as they leave the viewport and pause everything inside, pseudo-elements included:

```javascript
const sectionObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
        entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
    }
}, { rootMargin: "25% 0px" });   // resume a little before the section scrolls in

for (const section of document.querySelectorAll("main > section")) {
    sectionObserver.observe(section);
}
```

```css
[data-offscreen],
[data-offscreen] *,
[data-offscreen] *::before,
[data-offscreen] *::after {
    animation-play-state: paused;
}
```

Paused, not removed. The animation resumes from where it stopped, so nothing jumps when the section comes back.

**Animation loops.** Gate every `requestAnimationFrame` loop directly on visibility. A loop that checks a flag every frame still runs every frame.

```javascript
function createVisibleLoop(element, frame) {
    let handle = 0;
    const tick = (time) => {
        frame(time);
        handle = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && handle === 0) {
            handle = requestAnimationFrame(tick);
        } else if (!entry.isIntersecting && handle !== 0) {
            cancelAnimationFrame(handle);
            handle = 0;
        }
    });
    observer.observe(element);

    return () => {
        observer.disconnect();
        cancelAnimationFrame(handle);
        handle = 0;
    };
}
```

For Three.js, the same observer calls `renderer.setAnimationLoop(render)` and `renderer.setAnimationLoop(null)`. For GSAP, `ScrollTrigger`'s `toggleActions` or `onToggle` pauses a timeline that isn't scrubbed. For video, `video.pause()` when it leaves and `play()` when it returns.

**After a pause, clamp the step.** A loop that resumes after a pause sees one enormous frame delta. Physics, springs, and particles integrated over that delta explode or teleport. Cap the delta at 1/30 s, as in [threejs-core.md](threejs-core.md#scene-setup), and reset any integrator state on resume.

**Timers.** `setInterval` and `setTimeout` keep running offscreen and are throttled, not stopped, in hidden tabs. Anything visual on a timer belongs in a gated loop instead.

## The First Frame and Fallbacks

The page is complete before any script runs. Motion and WebGL enhance a finished first frame. They never build it.

- **Visible by default.** Content's resting CSS is its final state. An entrance animation starts from a class the script adds, so if the script fails, never loads, or Reduce Motion skips it, the content is already there. Content that rests at `opacity: 0` and waits for an observer is the `anti-slop` defect in `reference/layout-and-production.md`.
- **A poster under every canvas.** A still image of the scene, the same size, behind the canvas. It shows while Three.js loads, if WebGL isn't available, under Reduce Motion, and after a context loss. Hide it only once the first frame has rendered.
- **One smooth-scroll engine.** Lenis or nothing. Never Lenis and ScrollSmoother, never two Lenis instances, never a hand-rolled wheel handler next to either. Each one fights the others for the scroll position ([gsap.md](gsap.md#lenis-smooth-scrolling)).
- **Reduced motion is the final state.** Under `prefers-reduced-motion: reduce`, show where each animation would have ended. Shortening the same travel isn't reduced motion. The policy is in [cross-platform-tokens.md](cross-platform-tokens.md#reduced-motion-policy).

## WebGL Context Loss

The browser can take a WebGL context back at any time: GPU memory pressure, a driver reset, too many contexts on one page, a laptop switching GPUs. The canvas goes blank and stays blank unless the page handles it. `WebGLRenderer` already calls `preventDefault()` on the lost event, which is what allows a restore, and it rebuilds its own GL state on restore. The page still owns everything else.

```javascript
canvas.addEventListener("webglcontextlost", () => {
    renderer.setAnimationLoop(null);
    poster.hidden = false;   // the still image under the canvas
});

canvas.addEventListener("webglcontextrestored", () => {
    regenerateEnvironment();   // anything once rendered into a render target is gone
    renderer.setAnimationLoop(render);
    poster.hidden = true;
});
```

On restore, geometry and textures upload again on the next render, as long as their source data is still in memory. What doesn't come back is anything that only ever existed on the GPU: a PMREM environment map, a texture baked by rendering into a target once, a simulation's state in a ping-pong buffer. Regenerate those from their sources.

Test it on purpose. `renderer.forceContextLoss()` then `renderer.forceContextRestore()` from the console, or the `WEBGL_lose_context` extension directly. A page that has never been through a context loss has a bug nobody has seen yet.

Fewer contexts, fewer losses. One renderer per page, with scissor regions or a shared canvas for several views, rather than a canvas and a context per card.

## Teardown

Every route change, unmounted component, or closed view releases everything it started. In an SPA, whatever isn't released stacks up on each visit.

One `AbortController` per view removes every listener it added in one call. No need to keep the same function reference for `removeEventListener`:

```javascript
function mountHero(root) {
    const controller = new AbortController();
    const { signal } = controller;

    window.addEventListener("resize", onResize, { signal });
    root.addEventListener("pointermove", onPointerMove, { signal });
    const stopLoop = createVisibleLoop(root, renderFrame);

    return function unmountHero() {
        controller.abort();
        stopLoop();
    };
}
```

The checklist, for each view:

- [ ] `requestAnimationFrame` handles cancelled, `setAnimationLoop(null)` called.
- [ ] `setTimeout` and `setInterval` cleared.
- [ ] Every `IntersectionObserver`, `ResizeObserver`, and `MutationObserver` disconnected.
- [ ] Every listener removed: an aborted signal, or `removeEventListener` with the same function and the same capture flag it was added with.
- [ ] GSAP context or `matchMedia` reverted, including tweens on uniforms, camera values, and plain objects ([gsap.md](gsap.md#cleanup)).
- [ ] Three.js scene disposed, renderer disposed ([threejs-core.md](threejs-core.md#memory-management)).
- [ ] Async loaders guarded with an `isDisposed` flag, so a late result is disposed instead of added.
- [ ] Media stopped: `video.pause()`, then `removeAttribute("src")` and `load()` to release the decoder. `AudioContext` closed.
- [ ] Workers terminated, object URLs revoked.
- [ ] Lenis destroyed if the view created it.

## Verify

A pass needs numbers, not an impression.

1. **Offscreen count.** Run the [measurement](#measure-first) with the page scrolled to the footer. `offscreen` is 0.
2. **Route cycling.** Note the baseline: `document.querySelectorAll("*").length`, `document.querySelectorAll("canvas").length`, `document.getAnimations().length`, and `renderer.info.memory` where Three.js is in play. Navigate away and back five times. Every count returns to its baseline. A count that grows by the same amount on each visit is a leak, and the amount says how big.
3. **Heap.** In the browser's memory tool, take a snapshot after the first visit and another after the fifth, and compare. Detached DOM trees and growing listener counts point at the view that leaked.
4. **Context loss.** Force a loss and a restore. The poster shows, then the scene comes back with its environment.
5. **Fresh tab.** Load the page in a new profile with an empty cache. The console is clean.
6. **Frames.** A performance recording while scrolling the whole page has no long frames from offscreen work.

Report the counts, per `code-audit` (`reference/verification-loop.md`).
