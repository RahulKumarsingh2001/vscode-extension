# Billoo

Billoo is a local, lightweight VS Code break reminder. It never reads code, files, or keystrokes, ans no network or backend dependency.

## Use

Billoo begins tracking after VS Code starts. Configure **Billoo: Reminder Interval** (default: 60 minutes) and **Billoo: Break Duration** (default: 5 minutes) in Settings. Use the Command Palette for **Billoo: Show Billoo**, **Start Break**, **Stop Break**, and **Reset Timer**.

When an interval completes, VS Code displays a native bottom-right notification and opens Billoo's compact companion panel. VS Code does not expose an API for extensions to float an arbitrary webview over the editor, so this uses the supported native notification surface.
