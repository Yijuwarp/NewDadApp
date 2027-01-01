# Agent notes for NewDadApp

"New Dad Daily Guide": a client-only web app giving expecting fathers advice for each of the 280 days of pregnancy. React 19 + Vite, plain JavaScript (no TypeScript), no backend. `README.md` is still the stock Vite template, so use this file instead.

## Commands

- `npm ci`: install
- `npm run dev`: dev server
- `npm run build`: production build into `dist/`
- `npm run lint`: oxlint

There is no test suite.

## Structure

- `src/App.jsx` owns all persisted state and the due-date maths, and passes values and handlers down as props. Components in `src/components/` keep only local UI state.
- `src/data/dailyDatabase280.js` generates the advice, keyed by day 1-280. Text comes from blocks of weeks, each with seven-entry lists indexed by `dayOfWeek`.
- `src/data/pregnancyData.js` holds `WEEK_INFO`, `DAD_TOOLKIT` and `getDailyAdvice(day)`. Components read advice through `getDailyAdvice`, not from the database directly.
- `src/index.css` holds the theme variables and styles. `src/App.css` is not imported anywhere, so edits there do nothing.
- Vercel Analytics is mounted in `src/main.jsx`.

## Things to know

- **Each advice pillar has three names.** The UI says "What is going on / What should you do / Nice thing to do", the code uses `whatIsGoingOn` / `whatShouldYouDo` / `niceThingToDo`, and the spec uses `pillar1_goingOn` etc. Follow the code.
- **The advice is not unique per day**, despite the comments in the data file. Across 280 days there are 97 distinct `whatIsGoingOn` texts and 70 each of the other two, because the seven-entry lists repeat for every week in a block.
- **`docs/content_enrichment_spec.md` is a plan, not a description of the code.** It proposes a JSON file that does not exist. Its tone and pillar-alignment rules are still useful when writing advice.
- **Week sizes are defined twice**: `WEEK_INFO` and `WEEKLY_METRICS` (in `dailyDatabase280.js`). Change both together.
- **Persistence:** the due date and custom task list are written to both a cookie and `localStorage`. The cookie wins on load for the due date; `localStorage` wins for the task list. Everything else, including custom task completion, uses `localStorage` only. Don't put growing data in cookies: browsers reject them past about 4 KB. All keys start with `dadapp_`; renaming one loses users' saved data.
- **Custom task completion is keyed `${day}_${taskId}`**, not by task id alone.
