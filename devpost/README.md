# CounterCue

## Inspiration

Try reading “It passes between Earth and the Sun.” in 1.1 seconds while watching an eclipse. For the first 0.3 seconds, another caption is still on screen. A transcript can have every word right and still be hard to follow.

## What it does

CounterCue helps students and teachers repair an existing subtitle file. Paste or import SRT, choose a reading pace and set the lesson length. Scrub the two tracks, lock a cue that must land on a particular moment and download the repaired subtitles.

## How it works

The tricky part was borrowing time without pushing the next line into trouble. CounterCue reserves enough milliseconds for every line, then finds the smallest total movement of start and end times. It keeps the words and their order.

## Try breaking it

At 15 characters per second, the 18-second eclipse lesson has four flagged cues. Repair moves the boundaries by 2.834 seconds in total. Lock the second cue and it falls 1.300 seconds short. Unlock it and shrink the lesson to seven seconds. The words need 10.335 seconds, so export stops and the missing 3.335 seconds are visible.

## Evidence and limits

The solver matched exhaustive search on 27,000 small cases. The downloaded sample passed reimport with zero further movement. These checks measure timing. Reading comfort and speech alignment still need human review. A next step is to test the repaired track with learners watching the source lesson.

## Setup and credits

Open index.html locally. The app uses HTML, CSS, JavaScript and original SVG artwork.

Muhammad Ahmad set the campaign and design quality goals. OpenAI Codex created the concepts, design, development, tests, documentation and demos.
