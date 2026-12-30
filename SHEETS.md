# CounterCue · Google Sheets guide

The Miami science club is a hypothetical example. Keep private captions out of Google Sheets. Use one English SRT to prepare separate English and Spanish eclipse captions. CounterCue runs locally. Google Sheets processes the text you paste there. Only copy material suitable to share with Google. There is no automatic upload, sign-in, live sync or sponsor endorsement.

## Try the local reviewed example

1. Open `index.html` and choose **Google Sheets**. If you imported a file, choose **Reset example** first.
2. Choose **Try local reviewed Spanish example**. This loads six fixed sample approvals beginning with “Mira la Luna.” through the same validator without contacting Google.
3. Switch between **English** and **Spanish**. At 18 seconds and 15 characters per second, Spanish has four flagged cues and 2.167 seconds of total boundary movement. English has 2.834 seconds of movement.

## Review your captions

1. Choose **Import SRT**, select a UTF-8 English file or paste it, then choose **Load and repair**. Check the duration against the video.
2. Choose **Google Sheets** and **Copy template**. If clipboard access fails, copy the selected text manually. Only if pasting fails, choose **Download TSV** and use **File > Import** in Google Sheets. Select the downloaded file and use a tab separator. Check that the six columns and formulas appear correctly.
3. For normal clipboard use, select A1 in a blank Google Sheet and paste. Use a sheet locale that accepts commas between formula arguments. If Sheets changes numbers or dates in the English text, format column D as plain text and paste again.
4. Review each draft in E against D. Type the final Spanish as plain text in F for every row. Leave A through D unchanged.
5. Select the exact range shown in CounterCue, including the header. Copy the cells, paste into the dialog and choose **Validate & repair Spanish**. Fix any reported cell in Sheets and copy the range again.
6. Compare **Original** and **Repaired** timing, check the largest shift against the actual video and choose **Download .srt**. Spanish uses the suffix `-es-repaired.srt`. Switch to **English** for a separate English download. Save before resetting, importing another file or reloading the page.

## TSV contract

The first row contains these exact tab-separated labels.

```tsv
Cue	Start ms	End ms	English	Spanish draft	Approved Spanish
```

- A is sequential from 1. B and C are original integer milliseconds. D matches the original English exactly. The template always uses source timing, even in repaired preview.
- E2 is `=GOOGLETRANSLATE(D2,"en","es")`. Each following row references its own D cell. The importer accepts the expected formula, plain draft text or an empty E. E never supplies F.
- F starts empty. Every F must contain reviewed text. Pasted values cannot prove who reviewed them or reveal formulas behind computed values. Review is the editor’s responsibility.
- The parser accepts LF or CRLF, optional UTF-8 BOM, quoted cells and doubled internal quotes. It rejects malformed rows, changed source data, missing approvals, unsafe formula prefixes, embedded tabs, controls and multiline cells. Use single-line captions for Sheets. The regular SRT editor still supports multiline captions.
- Validation runs before replacing a track. Switching tracks keeps duration, reading limit and locks. The repair engine recalculates timing from each language's text. Infeasible repairs block download.

## Local checks

Run `node test.js` and `node qa.js`. The suites exercise the parser, timing engine and app handlers with simulated DOM and clipboard operations. They do not access a Google account.

## Google Sheets check on 30 December 2026

We tested File > Import in a blank Google Sheet with the six public eclipse rows, the draft formulas and the example wording in F. All six formulas returned Spanish. Two drafts differed from the local fixture. “Observa la Luna.” became “Mira la Luna.” in the first row and “Ese resplandor es la corona.” became “Ese brillo es la corona.” in the last. The example wording was fixed before the test. This comparison measures no translation quality.

[Template](CounterCue-en-es.tsv) · [Calculated values with sample approvals](Eclipse-example.tsv) · [Repaired Spanish file](Eclipse-es.srt)

The browser rejected an empty F2. Importing the completed values gave 2.167 seconds of total movement. The serialized output matched the downloaded Spanish example exactly. Running repair on it again moved no boundaries. The manual TSV import and calculated values were checked separately from the simulated clipboard tests.
