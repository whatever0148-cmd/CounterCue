# CounterCue for 305 CodeFest Session B

[Watch the 86 second demo](https://youtu.be/H9JEZCuvJzc) · [English subtitles](../Walkthrough.srt)

Two captions at once. Which one do you read?
This is a sample eclipse video for a Miami science club.
The second line appears three tenths of a second before the first one ends.
Muhammad Ahmed presents CounterCue for 305 Codefest, Session B.
At the same instant, switch to Repaired. Now there's just one line.
But how much time will a Spanish reader need?
Open Google Sheets in CounterCue and download the template.
Paste it into cell A1 of a blank sheet. There's no direct sync.
Column E uses GOOGLETRANSLATE to draft Spanish from the English in D.
An editor checks each line and types the approved Spanish in column F.
Copy all six columns back, including the header.
What happens if we skip review and leave F empty?
CounterCue stops at F2. A draft never approves itself.
Let's try the built-in, locally reviewed example.
This fixture goes through the same checks without contacting Google.
Switch between English and Spanish. The words change, and so does the timing.
The second Spanish caption now ends at 4.4 seconds instead of 3.5.
Check those shifts against the video before you export.
Download the Spanish SRT. The English track stays separate.


## Earlier internal walkthrough

The [81 captions](../CounterCue.srt) from this English walkthrough serve as a timing stress test. The script predates the [Google Sheets workflow](../SHEETS.md).

Muhammad Ahmed set the campaign and design quality goals. OpenAI Codex created the concept, design, code, tests, documentation, demos, sample lesson and original SVG artwork. Google Text-to-Speech provided the walkthrough narration. GOOGLETRANSLATE supplies drafts in Sheets.

## Narration

Which sentence would you read first?
Pause this eclipse lesson
at two and a half seconds.
Two captions are on screen
at the same time.
Switch to Repaired.
One sentence remains.
The words are identical.
Only the timing changed.
CounterCue is a subtitle editor
for short lessons.
It runs locally,
with a silent test scene.
The orange stripes mark
possible timing problems.
The green track shows
the proposed repair.
Select the second cue
to find the conflict.
It starts at 2.4 seconds.
The first ends at 2.7.
That's three tenths of a second
of overlap.
But fixing the overlap alone
would miss something.
Count the spaces and punctuation.
This line has 36 characters.
The original gives it
just 1.1 seconds.
At 15 characters per second,
it needs 2.4.
That's a setting you can change,
not a universal reading speed.
Watch what happens
to the two boundaries.
The first caption ends
three tenths of a second earlier.
The second starts on time
and stays for 1.3 seconds longer.
All six captions keep
their words and their order.
The solver adds up
how far each start and end moves.
It finds the smallest total shift
that meets the timing rules.
Here, that's 2.834 seconds
across the entire file.
Now imagine the second cue
has to match an animation.
Lock its original times.
That leaves a gap
of 1.3 seconds in reading time.
The download button turns off.
Unlock it, then shorten
the lesson to seven seconds.
Even with no gaps,
the captions need 10.335 seconds.
CounterCue shows exactly
how much time is missing.
Reset the lesson
and download the repaired file.
Let's import that same file
to check the result.
Six cues come back.
The required shift is now zero.
There's a second check
behind the interface.
For three short cues,
an independent test tries every schedule
on a tiny time grid,
including every combination of locks.
Across 27,000 cases,
both methods agreed on feasibility
and the minimum movement
whenever a repair was possible.
Timing still needs
a human review.
CounterCue can't hear the speaker
or measure comprehension.
Check the subtitles against
the real lesson before sharing.
