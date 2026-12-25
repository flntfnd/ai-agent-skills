# Performance

Finding why an app hangs, stutters, grows in memory, launches slowly, or drains the battery, and the code habits that prevent it. Choosing the tool and reading the result is here. How to drive `xctrace` from the command line, record a template, and export a trace is the `xcode-integration:xctrace` skill. SwiftUI view-update depth is `xcode-integration:swiftui-specialist`.

## Contents

- [Rules](#rules)
- [Pick the tool by symptom](#pick-the-tool-by-symptom)
- [Scheme diagnostics](#scheme-diagnostics)
- [Signposts](#signposts)
- [Field data](#field-data)
- [Review checklist](#review-checklist)

## Rules

- **Measure on a device, in a Release build.** The simulator runs on the Mac's CPU and GPU and its numbers say nothing about a phone. A Debug build is unoptimized and adds checks the shipping app doesn't have. Profile the configuration that ships, on the oldest device the app supports.
- **Reproduce first, then profile.** Write down the steps that show the problem. A trace of "using the app for a while" is noise.
- **One change per measurement.** Change one thing, record the same steps again, compare.
- **The field decides.** A clean trace on a developer's phone doesn't outrank a hang rate in the Xcode Organizer. Lab traces explain field data, they don't replace it.

## Pick the tool by symptom

| Symptom | Instruments template | What to look for |
| --- | --- | --- |
| Taps ignored, the app freezes for a moment | Time Profiler, with hang detection | Hang intervals on the main thread. Sort the heaviest stack inside each one. Apple counts main-thread unresponsiveness of 250 ms or more as a hang |
| Scrolling or animation stutters | Animation Hitches, plus the SwiftUI instrument | Hitches, and long view body updates in the frames around them |
| Too many view updates | SwiftUI | Which views update, how often, and the cause graph behind each update |
| Memory grows and doesn't come back | Allocations, then Leaks | Generations: mark one before an action and one after repeating it. Growth that survives repeating is the leak. Leaks finds unreachable cycles, not reachable growth |
| Slow launch | App Launch | Work before the first frame: static initializers, synchronous disk or network on the main actor, eager loading of things the first screen doesn't show |
| Battery drain, heat | Power Profiler | CPU, GPU, display, and network power over the session. Wakeups from timers and location |
| Slow file or database work | File Activity, or the database's own signposts | Main-thread I/O, many small writes |

The Xcode debug navigator's gauges (CPU, memory, energy, disk, network) are a first look while the app runs. They point at which template to record. They don't replace the trace.

## Scheme diagnostics

Turn these on in the scheme's Run action, Diagnostics tab, while developing. They catch the bug the trace would later explain.

| Diagnostic | Catches |
| --- | --- |
| Main Thread Checker | UI and AppKit work off the main thread |
| Thread Performance Checker | Priority inversions, and non-UI work on the main thread that should move off it |
| Thread Sanitizer | Data races. Swift 6's strict concurrency removes most, `@unchecked Sendable` and C code bring them back |
| Address Sanitizer | Out-of-bounds access and use after free, mainly in C, C++, and unsafe Swift |
| Malloc Stack Logging | Allocation history, so the memory graph can show where a leaked object was created |

Sanitizers slow the app down a lot. Run them on a test pass, not while profiling. Thread and Address Sanitizer can't run together.

In the memory graph debugger, a retain cycle shows as a loop of strong references. The usual causes are a closure capturing `self` strongly and stored on `self`, a delegate held strongly, and a `WKUserContentController` holding a message handler that holds its owner ([web-content.md](web-content.md#messages-from-javascript)).

## Signposts

Mark the app's own operations so they show up as named intervals in Instruments, beside the system's tracks. Without them, a trace shows that the app was busy, not what it was doing.

```swift
import os

enum Signposts {
    static let library = OSSignposter(subsystem: "com.example.player", category: .pointsOfInterest)
}

func importLibrary(from folder: URL) async throws -> Int {
    let signposter = Signposts.library
    let state = signposter.beginInterval("Import library")
    defer { signposter.endInterval("Import library", state) }

    let files = try FileManager.default.contentsOfDirectory(at: folder, includingPropertiesForKeys: nil)
    signposter.emitEvent("Files listed")
    return files.count
}
```

The `.pointsOfInterest` category puts the intervals on the Points of Interest track in every template. Use your own category for detail you only want in a custom view. Signposts cost almost nothing when nothing is recording, so they can stay in shipping code. They follow the same privacy rule as logging: no personal data in names or messages.

## Field data

Crash, hang, launch, memory, disk-write, and energy reports from real devices reach the Xcode Organizer from users who share analytics with developers. That needs no code and sends nothing of the app's own, so it's the default.

`MetricKit` delivers the same kind of reports to the app itself. Sending them anywhere is data collection: the privacy rules in `CLAUDE.md` apply, it needs explicit opt-in in the spec, and the App Store privacy label has to declare it. Without that, read them in the Organizer instead.

When the spec includes it, `MetricManager` (27) delivers reports as asynchronous sequences. It replaces `MXMetricManager` and its subscriber protocol, which are legacy.

```swift
import MetricKit

@MainActor
final class PerformanceReports {
    private let manager = MetricManager()
    private var tasks: [Task<Void, Never>] = []

    func start() {
        let manager = manager
        tasks.append(Task {
            for await report in manager.metricReports {
                store(report)   // a daily summary covering the previous 24 hours
            }
        })
        tasks.append(Task {
            for await report in manager.diagnosticReports {
                switch report.result {
                case .hang, .crash:
                    store(report)   // delivered as soon as the system has it
                default:
                    break
                }
            }
        })
    }

    func stop() {
        for task in tasks { task.cancel() }
        tasks.removeAll()
    }

    private func store(_ report: some Encodable) {
        // Both report types are Codable. Persist or upload under the opt-in the spec defines.
    }
}
```

Metric reports arrive at most once a day. Diagnostic reports arrive when they happen. Hang diagnostics only come from devices where hang detection is on, so a missing hang report isn't proof there was no hang. `MetricManager(enabledStateReportingDomains:)` segments metrics by app states declared with the StateReporting framework. Check the SDK for that API before using it.

## Review checklist

- [ ] No synchronous file, network, or database work on the main actor. Decoding, parsing, and image processing run off it.
- [ ] Nothing in a view's `body` that allocates heavily, sorts, filters, or formats a large collection. Compute it in the model when the inputs change.
- [ ] Observation is fine-grained: a view reads only the properties it shows, so an unrelated change doesn't re-render it.
- [ ] Long lists are lazy (`List`, `LazyVStack`, `LazyVGrid`), and rows have stable identity.
- [ ] Images are decoded at the size they're displayed, not at full resolution.
- [ ] Caches are bounded, by count or cost, and clear on memory pressure.
- [ ] Repeating work tolerates delay: `Task.sleep(for:tolerance:)` with a tolerance, so the system can batch wakeups. No polling where a notification or an async sequence exists.
- [ ] Background work is scheduled with the system: SwiftUI's `.backgroundTask` with an app-refresh identifier, or `BGTaskScheduler`. Never a timer kept alive in the background.
- [ ] Animations and `TimelineView` pause when off screen or when the scene isn't active.
- [ ] Every closure stored on `self` that refers to `self` captures it weakly, or the cycle is broken on teardown.
- [ ] Launch does only what the first screen needs. Everything else is deferred.
