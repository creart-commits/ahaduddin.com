# Visual QA Rule (Always Verify After Building)

After every UI, CSS, layout, or build change in `Portfolio V2`:
1. Rebuild with `cd "Portfolio V2" && python3 _tools/build.py` and verify JS syntax with `node --check js/main.js`.
2. Capture headless Chrome screenshots of **both Desktop (`1440x900`) and Mobile (`520x844` to trigger `<=600px` / `<=780px` mobile media queries cleanly on macOS Chrome)** on the affected pages (Home, Work, and/or case studies) in Dark and Light modes, and inspect them visually with `read_file` before committing or reporting completion.
3. Verify no horizontal overflow, no missing navbar buttons/controls, and readable contrast in both Dark and Light themes.
