# The Byte Café – JavaScript Lab (completed)

This folder contains the completed starter project for the JavaScript Lab Practical.

## Run the project

1. Open this whole `ByteCafeJS_Team` folder in VS Code.
2. Start the Live Server extension from `index.html`.
3. Keep the browser console open with F12.
4. Do not open the HTML files by double-clicking them. The JavaScript modules and `fetch()` need an HTTP server.

## Check the work

- Open `exercises/tests.html` with Live Server. Expected result: **24 of 24 tests pass**.
- Open `index.html`. The menu is loaded from `data/menu.json`; category filters, search, order totals, localStorage persistence and booking validation are implemented.
- Open `exercises/events-lab.html` to run the bubbling, delegation and keyboard experiments. The C2 digit-prevention experiment is implemented. The A2 and B2 toggles remain commented so you can enable them during the experiment as instructed in the handout.
- Open `exercises/debug/buggy.html`. All 11 bugs are fixed; the page should show four tip buttons and calculate the sample bill correctly.

## Files changed

- `js/logic.js`: all nine required pure functions, plus `countByCategory()` from review exercise 18.3.
- `js/main.js`: Parts 3–8 (DOM, render, filtering, order, validation and fetch).
- `exercises/events-lab.html`: C2 keyboard prevention experiment.
- `exercises/debug/buggy.html` and `exercises/debug/js/buggy.js`: all 11 Debug Clinic fixes.

The supplied `index.html`, `css/style.css`, menu data and Part 2 test files are preserved.

## Before submitting

- Fill both partner names at the top of `js/main.js`.
- Complete each partner's own reflection and the contribution/signature section in the lecturer's worksheet.
- Rename this folder and ZIP to the exact format requested by your lecturer: `ByteCafeJS_<SurnameA>_<SurnameB>`.
- The companion `ByteCafeJS_Solution_Guide.docx` contains written answers for the lab questions, experiment outcomes, review questions and practical exercises.
- `BONUS-EXTENSIONS.md` contains complete integration snippets for the optional extension challenges.
