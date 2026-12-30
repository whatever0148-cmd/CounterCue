# CounterCue

[Open the live demo](https://whatever0148-cmd.github.io/CounterCue/)

![The CounterCue interface](preview.jpg)

A subtitle timing bench for short lessons. Bring an existing SRT and find out whether its words can fit the time available. The eclipse lesson opens ready to try.

## Run locally

Open **index.html** in a current desktop or mobile browser. Keep app.js, timing.js and style.css next to it. No install, server, network, microphone or account is needed. Files stay in the tab. Reloading discards edits.

## Give it a minute

1. Scrub to 2.500 seconds and switch between **Original** and **Repaired**. Two lines compete in the original. The repaired track shows one. The orange stripes flag timing issues. The cue sheet explains them in text.
2. Select a cue to jump to its start. Left and right arrows on the timeline move 100 milliseconds. Hold Shift for a single millisecond. Play advances a silent test scene. The timeline spans both tracks so the original remains visible beyond a shorter duration.
3. Lock cue 2. Its 36 characters require 2.400 seconds at 15 characters per second. Its original 1.100 seconds leave a 1.300 second deficit. Unlock it.
4. Set duration to 7. The six cues need 10.335 seconds. Export stays disabled until all constraints fit. Reset the example for a feasible repair.
5. Choose **Import SRT** to paste or select a UTF-8 file. Import resets locks and uses the last ending time as an initial duration. Enter the actual video duration and choose a reading limit. Changes recalculate immediately. **Download .srt** always exports the repaired track.

## Which line should I listen to first?

A file can pass every timing check while a sentence appears too early. **Review cue** jumps to the start or end that moved furthest. Switch to Original at the same instant and compare. Check the sound in your source video before accepting the change.

Try the [81 captions from our own walkthrough](CounterCue.srt). Set the duration to 135.800 seconds. At 15 characters per second, 41 captions have timing flags. After repair there are zero flags, but cue 74 now starts 1.586 seconds earlier. At 17 characters per second the largest change is 0.524 seconds at cue 22. Neither setting tells us whether viewers can understand the lesson.

Run **node qa.js** to repeat the checks, including a one millisecond shortfall and the first duration that permits export. The [six slide presentation](CounterCue.pdf) walks through the eclipse example.

## What the numbers mean

Each cue gets at least its Unicode code point count divided by the chosen rate, rounded up to whole milliseconds. Spaces, punctuation and each normalised line break count. The default 15 is adjustable. It is a teaching example, not a universal reading standard.

A lock fixes the original start and end. For each stretch between fixed boundaries, compare total required time with available time. If any stretch is too short, report its local deficit. Check the duration of each locked cue separately. Negative space indicates conflicting fixed bounds. The individual deficits need not add up to one possible extension.

For feasible stretches, subtract the accumulated minimum reading time from every boundary. The transformed starts and ends must be nondecreasing. A sorted list of slope breakpoints and a backwards pass solve bounded L1 isotonic regression. Adding the offsets back gives ordered times with minimum total absolute movement across starts and ends. Ties favour earlier times. Cues can touch. A flagged cue can keep its original times if moving its neighbour resolves the conflict.

## Boundaries

- Basic SRT with two-digit hours, comma milliseconds, optional numeric indices and blank separators. Export renumbers blocks and writes CRLF. File order and caption text are retained. Tags appear literally and count towards speed.
- Up to 1,500 cues and 1 million JavaScript string units. File picker limit 4 million bytes. Reading range 1 to 100 whole characters per second. Duration 0.001 to 359999.999 seconds.
- The eclipse graphic is a test scene for every file. CounterCue does not analyse audio, speech, line layout or comprehension. Review the SRT against the actual video before use. The score measures timing movement only.

## Verification and development

Run **node test.js** with Node 24. No packages are required. The suite enumerates three one-character cues on a five-step grid with every lock combination and compares feasibility and cost against a separate exhaustive scheduler. The run matched 27,000 cases, including 8,128 feasible and 18,872 impossible. Further checks cover Unicode, invalid input, round trips, touching intervals and locks.

See [development notes](DEVELOPMENT.md), [mini pitch](presentation/README.md) and [submission draft](Devpost.md). A video is separate from this source package.

## Credits

Muhammad Ahmad set the campaign and design quality goals. OpenAI Codex created the concept, design, implementation, tests, documentation and demos, including the sample lesson and original SVG artwork.
