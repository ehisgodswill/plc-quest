# PLC Quest

A cartoon-style, browser-based trainer for industrial automation programming, taking learners from first rung to commissioning. No PLC hardware required.

## Status

Early draft (v0.1.0).

| Working | Not built yet |
|---|---|
| Ladder editor with NO/NC contacts, OR branches and coils | Accounts and cloud sync |
| Simulated PLC with one on-delay timer | Counters, further timer types |
| Virtual plant, side by side or floating | Animated machines |
| Automatic lesson checking | Fault-finding mode |
| Four starter lessons | The rest of the 168-lesson curriculum |
| Guest progress saved in the browser | |

## Quick start

Requires Node.js 18 or 20+.

```bash
npm install
npm run dev
```

Open the address Vite prints (usually http://localhost:5173).

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build |

## Tech stack

React 18, TypeScript, React Router and Vite. Styling is plain CSS.

## Structure

```
src/
  main.tsx              Routes
  styles.css            Theme and layout
  components/
    Layout.tsx          Header and navigation
    LessonMenu.tsx      Lesson sidebar
    LadderEditor.tsx    Rung editor
    VirtualPlant.tsx    Inputs, outputs and timer
  pages/
    Home.tsx            /
    Path.tsx            /path
    Lesson.tsx          /lesson/:id
    Account.tsx         /account
  data/
    curriculum.ts       Module titles
    lessons.ts          Lesson definitions and tests
  lib/
    plc.ts              Scan engine
    progress.ts         Saved progress
```

## Adding a lesson

Append an object to `src/data/lessons.ts`:

```ts
{
  id: '5',
  title: 'Guard interlock',
  task: 'Run the saw when Run is on and the guard is closed.',
  hint: 'Guard open is a normally closed contact.',
  inputs: ['Run', 'Guard open'],
  outputs: ['Saw'],
  steps: [['00', 1, '0'], ['10', 1, '1'], ['11', 1, '0']],
}
```

Each step is `[input bits, seconds, expected output bits]`, with bits in the order the names are listed. State carries over between steps, so latching can be tested.

Optional fields: `start` sets the initial input bits (e.g. `'01'` for a normally closed stop button), and `timer: true` enables timer T1.

Keep `id` values unique and stable, because saved progress refers to them.

## How the engine works

- A scan runs every 100 ms; rungs solve from top to bottom.
- Contacts in a branch are ANDed, and branches are ORed.
- A rung with no contacts or no output is ignored.
- If two rungs drive one coil, the lower rung wins.
- There is a single timer, T1, preset to 5 seconds. Use it on one rung only.

## Progress storage

Completed lessons and ladder programs are saved in `localStorage` under `plcquest.v1`. Clearing browser data erases them. Cloud sync belongs in `src/lib/progress.ts`; it will need asynchronous loading and a merge of guest progress at sign-up.

## Deploying to Vercel

1. Push the project to a Git repository.
2. Import it in Vercel and keep the **Vite** preset (build `npm run build`, output `dist`).
3. Deploy.

`vercel.json` sends all routes to `index.html`, so page refreshes work.

## Theme

| Colour | Hex |
|---|---|
| Yellow | `#FFF07C` |
| Green | `#84B46A` |
| Red | `#D64045` |
| Blue | `#47769A` |
| Brown | `#3D3629` |

Fonts: Fredoka (headings) and Nunito (text).

## Safety

PLC Quest is a learning simulator. It does not replace supervised work on real equipment or certified safety training.