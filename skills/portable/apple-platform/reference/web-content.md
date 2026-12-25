# Web Content in a Native App

Hosting a web build inside a SwiftUI app: a Three.js scene, a web-based editor, documentation that ships with the app. SwiftUI's own `WebView` and `WebPage` cover this. No `UIViewRepresentable` or `NSViewRepresentable` wrapper around `WKWebView`.

Check App Review first. An app that's mostly a website in a frame fails the minimum-functionality guideline. All code that runs has to ship in the bundle: downloading script that adds or changes features breaks the rule against downloaded executable code. Bundled web content that's part of a real native app is fine.

## Contents

- [Serve the Bundle on a Custom Scheme](#serve-the-bundle-on-a-custom-scheme)
- [The Page and the View](#the-page-and-the-view)
- [Calling JavaScript](#calling-javascript)
- [Messages from JavaScript](#messages-from-javascript)
- [Process Termination](#process-termination)
- [Checklist](#checklist)

## Serve the Bundle on a Custom Scheme

Don't load bundled files from `file://`. A page loaded from a file URL has an opaque origin, so ES module imports, `fetch()` of its own JSON, and workers fail with origin errors. Serve the files on a scheme the app owns instead. Every request then has a real origin, and nothing outside the web folder can be read.

```swift
import Foundation
import UniformTypeIdentifiers
import WebKit

struct BundleSchemeHandler: URLSchemeHandler {
    let root: URL   // the folder of web files inside the app bundle

    func reply(for request: URLRequest) -> AsyncThrowingStream<URLSchemeTaskResult, any Error> {
        AsyncThrowingStream { continuation in
            do {
                guard let url = request.url else { throw URLError(.badURL) }
                let relative = url.path().isEmpty || url.path() == "/" ? "index.html" : String(url.path().dropFirst())
                let file = root.appending(path: relative).standardizedFileURL
                guard file.path().hasPrefix(root.standardizedFileURL.path()) else {
                    throw URLError(.noPermissionsToReadFile)   // "../" outside the web folder
                }
                let data = try Data(contentsOf: file)
                let mimeType = UTType(filenameExtension: file.pathExtension)?.preferredMIMEType ?? "application/octet-stream"
                continuation.yield(.response(URLResponse(url: url, mimeType: mimeType, expectedContentLength: data.count, textEncodingName: nil)))
                continuation.yield(.data(data))
                continuation.finish()
            } catch {
                continuation.finish(throwing: error)
            }
        }
    }
}
```

The response needs the right MIME type. A module served as `application/octet-stream` won't run. Vendor every library the page uses (Three.js, GSAP) into the web folder. No CDN: the app has to work offline, and a third-party request is a privacy disclosure.

## The Page and the View

`WebPage` is the observable model: URL, title, loading state, navigation, JavaScript. `WebView` draws it. One page binds to one view at a time.

```swift
import SwiftUI
import WebKit

struct AppNavigationDecider: WebPage.NavigationDeciding {
    let scheme: String
    let openExternally: OpenURLAction

    func decidePolicy(for action: WebPage.NavigationAction, preferences: inout WebPage.NavigationPreferences) async -> WKNavigationActionPolicy {
        guard let url = action.request.url else { return .cancel }
        if url.scheme == scheme { return .allow }
        openExternally(url)   // links out of the bundle open in the browser, never inside the app
        return .cancel
    }
}

struct SceneScreen: View {
    let schemeHandler: any URLSchemeHandler   // BundleSchemeHandler(root:) from the section above
    @Environment(\.openURL) private var openURL
    @State private var page: WebPage?

    var body: some View {
        Group {
            if let page {
                WebView(page)
            }
        }
        .task {
            guard let scheme = URLScheme("scene"), let start = URL(string: "scene://app/index.html") else { return }
            var configuration = WebPage.Configuration()
            configuration.urlSchemeHandlers[scheme] = schemeHandler
            let page = WebPage(configuration: configuration, navigationDecider: AppNavigationDecider(scheme: "scene", openExternally: openURL))
            self.page = page
            do {
                for try await _ in page.load(start) {}
            } catch {
                // A load failure is a bug in the bundle. Show the native error state, not a blank view.
            }
        }
    }
}
```

The page is built in `.task` because the decider needs `openURL` from the environment. A scheme name must start with a letter, use only letters, digits, `+`, `-`, and `.`, and can't be one WebKit already handles.

Set `page.isInspectable = true` only in Debug builds, so Safari's Web Inspector can attach during development.

## Calling JavaScript

`callJavaScript` runs a function body. Arguments arrive as local variables, so values are never spliced into the script string.

```swift
import WebKit

@MainActor
func setSceneProgress(_ progress: Double, on page: WebPage) async throws {
    _ = try await page.callJavaScript("window.scene?.setProgress(progress)", arguments: ["progress": progress])
}
```

Calls made before the page has finished loading reach a page where the function doesn't exist yet. Wait for the load sequence to finish before the first call, and queue anything the app sends before that.

## Messages from JavaScript

The SwiftUI API has no message handler of its own. Use the configuration's `userContentController`, which is a `WKUserContentController`, with a small relay object as the handler.

```swift
import WebKit

final class ScriptMessageRelay: NSObject, WKScriptMessageHandler {
    private let receive: @MainActor (Any) -> Void

    init(receive: @escaping @MainActor (Any) -> Void) {
        self.receive = receive
    }

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        receive(message.body)
    }
}
```

Register it before building the page, with `configuration.userContentController.add(relay, name: "scene")`. The page posts with `window.webkit.messageHandlers.scene.postMessage(value)`.

The controller holds its handlers strongly. If the relay's closure captures the model that owns the page, the model can never be freed: model, page, configuration, controller, relay, model. Capture the owner weakly in the closure (`{ [weak model] body in model?.handle(body) }`), and call `removeScriptMessageHandler(forName:)` when the page goes away. Treat every message body as untrusted input and validate it before acting on it.

## Process Termination

Web content runs in a separate process, and the system can end it under memory pressure. The view goes blank. Watch for it and reload:

```swift
import WebKit

@MainActor
func keepAlive(_ page: WebPage) async {
    do {
        for try await _ in page.navigations {}
    } catch WebPage.NavigationError.webContentProcessTerminated {
        page.reload()
    } catch {
        // Other navigation errors: show the native error state.
    }
}
```

State held only in the page's JavaScript is lost when the process ends. Keep anything that matters on the Swift side and hand it back after the reload.

## Checklist

- [ ] Bundled files served on a custom scheme, never `file://`. Paths can't escape the web folder.
- [ ] Every library vendored. No CDN or third-party request.
- [ ] Links out of the bundle open in the browser via `openURL`.
- [ ] No JavaScript calls before the first load finishes. Early messages queued.
- [ ] Message handlers registered through a relay that holds its owner weakly, and removed on teardown.
- [ ] Process termination handled with a reload and restored state.
- [ ] `isInspectable` in Debug only.
- [ ] On macOS, the sandbox's outgoing network entitlement only if the page loads anything remote. It shouldn't need to.
- [ ] The page's motion honors Reduce Motion. In the web view, `prefers-reduced-motion` follows the system setting, so the web build's own reduced-motion path is what runs. Check it with the setting on.
