# Development record

1. Defined the teaching question using a six-cue eclipse lesson. The original has two overlaps and two lines above the chosen reading limit.
2. Separated SRT parsing, timing checks, repair and serialisation from the browser interface. Kept all times in integer milliseconds and treated locks as fixed boundaries.
3. Built a silent eclipse monitor, striped issue track, repaired track and cue-by-cue comparison. The same timing data drives the playhead, preview and download.
4. Ran the page locally in an isolated headless browser at 1440 × 1000 and an emulated 390 × 844. Checked play, seeking, track comparison, locking, infeasible duration, invalid and valid paste, file import and actual SRT download. Parsed the downloaded file and reimported it with zero further shift.
5. Inspected screenshots and corrected wrapping of phone cue numbers and tick alignment. Repeated the browser checks. Ran a separate exhaustive grid comparison against the timing engine.

No learner study, physical phone evaluation or screen reader certification was performed. A useful next test would compare reading comfort and sync errors with the source video present.

Muhammad Ahmad set the campaign and design quality goals. OpenAI Codex handled concepts, design, development, tests, documentation and demos.
