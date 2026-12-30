# Development record

## Earlier English prototype

1. Defined the teaching question using a six-cue eclipse lesson. The original has two overlaps and two lines above the chosen reading limit.
2. Separated SRT parsing, timing checks, repair and serialisation from the browser interface. Kept all times in integer milliseconds and treated locks as fixed boundaries.
3. Built a silent eclipse monitor, striped issue track, repaired track and cue-by-cue comparison. The same timing data drives the playhead, preview and download.
4. Ran the page locally in an isolated headless browser at 1440 × 1000 and an emulated 390 × 844. Checked play, seeking, track comparison, locking, infeasible duration, invalid and valid paste, file import and actual SRT download. Parsed the downloaded file and reimported it with zero further shift.
5. Inspected screenshots and corrected wrapping of phone cue numbers and tick alignment. Repeated the browser checks. Ran a separate exhaustive grid comparison against the timing engine.
6. Ran node qa.js on the copied release. Review cue selected the largest boundary change on the earlier internal walkthrough with 81 captions and updated when the pace changed. The checks use simulated interface elements.

No learner study, physical phone evaluation or screen reader certification was performed. A useful next test would compare reading comfort and sync errors with the source video present.

## Google Sheets release

Imagine a Miami science club preparing Spanish captions for an English eclipse lesson. The club is hypothetical. No user study was conducted.

For an offline comparison, choose **Reset example**, open the **Google Sheets** dialog and select **Try local reviewed Spanish example**. The first approved line is “Mira la Luna.” The six captions use the same original times in both languages. With 18 seconds and a limit of 15 characters per second, measured total movement across starts and ends was **2.167 s in Spanish** and **2.834 s in English**. Each track had four flagged captions before repair. These figures measure timing alone.

For your own review, choose **Copy template** and paste into A1 in a blank Google Sheet. **Keep private captions out of Google Sheets.** Google processes what you paste there. GOOGLETRANSLATE drafts Spanish in E. Compare each draft with the English in D and type your approved wording in F for every row. Keep A through D unchanged. Paste all six columns including the header back into CounterCue and choose **Validate & repair Spanish**. The app checks the source and requires F. It cannot verify the translation or who approved it. Switch languages to download each repaired SRT separately.

The Node checks cover template generation, approval errors, retry, simulated clipboard fallback, language switching and separate downloads. They do not test a live Google Sheet or File > Import. The earlier browser checks covered the English prototype.

For an internal stress test, import the [81 captions from an earlier walkthrough](CounterCue.srt) and set the duration to 135.800 seconds. At 15 characters per second, repair clears 41 timing flags. **Review cue** jumps to cue 74, which starts 1.586 seconds earlier. At 17 characters per second, repair clears 18 flags and the largest shift is 0.524 seconds earlier at cue 22. Readers get less time at the faster pace. Check both tracks against the recording before sharing.

Muhammad Ahmed set the campaign and design quality goals. OpenAI Codex created the concept, design, code, tests, documentation, demos, sample lesson and original SVG artwork. Google Text-to-Speech provided the walkthrough narration. GOOGLETRANSLATE supplies drafts in Sheets.
