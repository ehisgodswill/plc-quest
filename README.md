# PLC Quest
A ladder logic trainer built on the graphical editor and variable table from [OpenPLC Editor](https://github.com/Autonomy-Logic/openplc-editor), with STruC++ (https://github.com/Autonomy-Logic/STruCpp).

## Run
Node.js 22. `npm install`, then `npm run dev`. Vercel: import the repository (Vite preset).

## Editing
Add a rung, drag contacts and coils from the left toolbar onto it, click `???` and type a tag name, then click elsewhere. Pressing Enter may create a duplicate tag.

## Simulator (src/lib/ldRun.ts)
Contacts, coils and parallel branches. Function blocks (timers, counters) are not simulated yet, so lesson 4 cannot be passed.

## Known gaps
- Tag suggestions are empty (no language server in the browser).
- Tags you add yourself are not saved on reload.
- Accounts are not connected.

## Licence
GPL-3.0-or-later (see LICENSE). `vendor/src` is from OpenPLC Editor and `vendor/strucpp` is built from STruC++ v1.0.0; copyright remains with their authors. Changes: platform back end replaced by no-op stubs, tests removed. If you distribute or host this, publish the corresponding source.
