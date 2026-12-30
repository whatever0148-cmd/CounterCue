# CounterCue | 305 CodeFest Session B

Imagine a Miami science club preparing Spanish captions for an English eclipse lesson. The club is hypothetical. No user study was conducted.

For an offline comparison, choose **Reset example**, open the **Google Sheets** dialog and select **Try local reviewed Spanish example**. The first approved line is “Mira la Luna.” The six captions use the same original times in both languages. With 18 seconds and a limit of 15 characters per second, measured total movement across starts and ends was **2.167 s in Spanish** and **2.834 s in English**. Each track had four flagged captions before repair. These figures measure timing alone.

For your own review, choose **Copy template** and paste into A1 in a blank Google Sheet. **Keep private captions out of Google Sheets.** Google processes what you paste there. GOOGLETRANSLATE drafts Spanish in E. Compare each draft with the English in D and type your approved wording in F for every row. Keep A through D unchanged. Paste all six columns including the header back into CounterCue and choose **Validate & repair Spanish**. The app checks the source and requires F. It cannot verify the translation or who approved it. Switch languages to download each repaired SRT separately.

## English timing demo

Choose **Reset example**.

1. **Look at 2.500 seconds.** Two subtitles compete while the Moon moves across the Sun.
2. **Read the second line.** A student has 1.100 seconds for 36 characters.
3. **Choose a pace.** At 15 characters per second that line needs 2.400 seconds.
4. **Switch tracks.** The first line ends 0.300 seconds earlier. The second ends 1.300 seconds later.
5. **Keep the words.** All six cues remain in order. Their boundaries move 2.834 seconds in total.
6. **Lock the second cue.** The missing 1.300 seconds now have nowhere to go.
7. **Try seven seconds unlocked.** The lesson needs 10.335 seconds. CounterCue explains the gap and blocks export.
8. **Return to 18 seconds.** Download the SRT and check speech alignment in the source lesson.

For an internal stress test, import the [81 captions from an earlier walkthrough](../CounterCue.srt) and set the duration to 135.800 seconds. At 15 characters per second, repair clears 41 timing flags. **Review cue** jumps to cue 74, which starts 1.586 seconds earlier. At 17 characters per second, repair clears 18 flags and the largest shift is 0.524 seconds earlier at cue 22. Readers get less time at the faster pace. Check both tracks against the recording before sharing.

Muhammad Ahmed set the campaign and design quality goals. OpenAI Codex created the concept, design, code, tests, documentation, demos, sample lesson and original SVG artwork. Google Text-to-Speech provided the walkthrough narration. GOOGLETRANSLATE supplies drafts in Sheets.
