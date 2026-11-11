# ArmenianAlphabet

Angular 20 app. The build uses `@angular/build` through the lightweight `architect` runner instead of the full Angular CLI, which keeps `npm ci` to roughly 220 packages.

- `npm start`: dev server on `http://localhost:4200/`
- `npm run build`: production build into `dist/armenian-alphabet/browser`
- `npm run ng -- generate component foo`: runs the full Angular CLI on demand via npx (not installed)
