# CounterCue

## Inspiration

Try reading “It passes between Earth and the Sun.” in 1.1 seconds while watching an eclipse. For the first 0.3 seconds, another caption is still on screen. A transcript can have every word right and still be hard to follow.

## What it does

CounterCue helps students and teachers repair an existing subtitle file. Paste or import SRT, choose a reading pace and set the lesson length. Scrub the two tracks, lock a cue that must land on a particular moment and download the repaired subtitles.

Imagine a Miami science club preparing Spanish captions for an English eclipse lesson. The club is hypothetical. No user study was conducted.

For an offline comparison, choose **Reset example**, open the **Google Sheets** dialog and select **Try local reviewed Spanish example**. The first approved line is “Mira la Luna.” The six captions use the same original times in both languages. With 18 seconds and a limit of 15 characters per second, measured total movement across starts and ends was **2.167 s in Spanish** and **2.834 s in English**. Each track had four flagged captions before repair. These figures measure timing alone.

For your own review, choose **Copy template** and paste into A1 in a blank Google Sheet. **Keep private captions out of Google Sheets.** Google processes what you paste there. GOOGLETRANSLATE drafts Spanish in E. Compare each draft with the English in D and type your approved wording in F for every row. Keep A through D unchanged. Paste all six columns including the header back into CounterCue and choose **Validate & repair Spanish**. The app checks the source and requires F. It cannot verify the translation or who approved it. Switch languages to download each repaired SRT separately.

## How it works

The tricky part was borrowing time without pushing the next line into trouble. CounterCue reserves enough milliseconds for every line, then finds the smallest total movement of start and end times. It keeps the words and their order.

## Try breaking it

At 15 characters per second, the English eclipse lesson has four flagged cues. Repair moves the boundaries by 2.834 seconds in total. Lock the second cue and it falls 1.300 seconds short. Unlock it and shrink the lesson to seven seconds. The words need 10.335 seconds, so export stops and the missing 3.335 seconds are visible.

## Evidence and limits

For an internal stress test, import the [81 captions from an earlier walkthrough](../CounterCue.srt) and set the duration to 135.800 seconds. At 15 characters per second, repair clears 41 timing flags. **Review cue** jumps to cue 74, which starts 1.586 seconds earlier. At 17 characters per second, repair clears 18 flags and the largest shift is 0.524 seconds earlier at cue 22. Readers get less time at the faster pace. Check both tracks against the recording before sharing.

The solver matched exhaustive search on 27,000 small cases. The downloaded sample passed reimport with zero further movement. These checks measure timing. Reading comfort and speech alignment still need human review. A next step is to test the repaired track with learners watching the source lesson.

## Setup and credits

Open index.html locally. The app uses HTML, CSS and JavaScript. Local tests simulate the interface and clipboard. They do not exercise a live Google account.

Muhammad Ahmed set the campaign and design quality goals. OpenAI Codex created the concept, design, code, tests, documentation, demos, sample lesson and original SVG artwork. Google Text-to-Speech provided the walkthrough narration. GOOGLETRANSLATE supplies drafts in Sheets.
