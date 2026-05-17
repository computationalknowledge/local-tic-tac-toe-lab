# Lab: Build and Run Tic-Tac-Toe on a Local Node.js Web Server

This lab walks you through creating a complete browser-based tic-tac-toe game and serving it from a local Node.js web server. It is designed for a beginner-friendly blog article, but the finished project still uses a clean separation between server code, HTML, CSS, and game logic.

## What You Will Build

By the end of the lab, you will have:

- A local Node.js HTTP server.
- A static browser game served by that server.
- A playable two-player tic-tac-toe board.
- Win, draw, and turn detection.
- A scoreboard that persists during the current browser session.
- A responsive layout for desktop and mobile screens.

## Prerequisites

Install Node.js before starting.

Check your installation:

```powershell
node --version
npm --version
```

If both commands print version numbers, you are ready.

## Project Structure

```text
local-tic-tac-toe-lab/
├── package.json
├── server.js
└── public/
    ├── index.html
    ├── styles.css
    └── app.js
```

## Step 1: Create the Project Folder

Create a new folder and open it in your terminal:

```powershell
mkdir local-tic-tac-toe-lab
cd local-tic-tac-toe-lab
```

In this prepared lab folder, the files already exist. If you are following the article manually, create the files shown in the project structure above.

## Step 2: Add `package.json`

The `package.json` file tells npm how to run the project.

```json
{
  "name": "local-tic-tac-toe-lab",
  "version": "1.0.0",
  "description": "A complete lab for building and running a tic-tac-toe game on a local Node.js web server.",
  "main": "server.js",
  "scripts": {
    "start": "node server.js"
  },
  "license": "MIT"
}
```

The important part is the `start` script. It lets the user run the app with:

```powershell
npm start
```

## Step 3: Create the Local Node.js Server

The server uses Node's built-in `http`, `fs`, and `path` modules. No external packages are needed.

Key responsibilities:

- Listen on `127.0.0.1:3000`.
- Serve `public/index.html` for `/`.
- Serve CSS and JavaScript files from `public/`.
- Return a helpful `404` if a file is missing.

The full implementation is in [`server.js`](server.js).

## Step 4: Build the HTML

The HTML file creates the visible app:

- A status message.
- Nine board buttons.
- A reset button.
- A scoreboard.

The board cells are regular buttons so keyboard and screen-reader users get a better starting experience than they would from plain `div` elements.

The full file is in [`public/index.html`](public/index.html).

## Step 5: Style the Game

The CSS creates a centered game interface with:

- A fixed 3-by-3 board.
- Large X and O marks.
- Clear hover and focus states.
- Highlighting for the winning line.
- A responsive layout that stacks on small screens.

The full stylesheet is in [`public/styles.css`](public/styles.css).

## Step 6: Add the Game Logic

The JavaScript file controls the game state.

It tracks:

- The current board values.
- Whose turn it is.
- Whether the game is over.
- The score for X, O, and draws.

The main workflow is:

1. A player clicks an empty cell.
2. The script places the current player's mark.
3. The script checks every possible winning line.
4. If a player won, the score updates and the board locks.
5. If the board is full, the draw count updates.
6. Otherwise, the turn switches to the other player.

The full script is in [`public/app.js`](public/app.js).

## Step 7: Run the Application

From the project folder, run:

```powershell
npm start
```

You should see:

```text
Tic-tac-toe lab server running at http://127.0.0.1:3000
```

Open this URL in your browser:

```text
http://127.0.0.1:3000
```

## Step 8: Test the Game

Use this quick test checklist:

- Click an empty square. It should show `X`.
- Click another empty square. It should show `O`.
- Try clicking an occupied square. It should not change.
- Complete a winning line. The game should announce the winner and highlight the line.
- Fill the board without a winner. The game should announce a draw.
- Click `New game`. The board should reset while the scoreboard remains.

## Troubleshooting

### `node` Is Not Recognized

Node.js is probably not installed or not available on your PATH. Install Node.js, then close and reopen your terminal.

### Port 3000 Is Already in Use

Run the server on another port:

```powershell
$env:PORT=4000
npm start
```

Then open:

```text
http://127.0.0.1:4000
```

### Browser Shows `Not found`

Make sure the `public` folder exists and contains:

```text
index.html
styles.css
app.js
```

### JavaScript Changes Do Not Appear

Refresh the browser. If needed, do a hard refresh:

- Windows/Linux: `Ctrl + F5`
- macOS: `Cmd + Shift + R`

## Suggested Extensions

Once the basic version works, readers can extend it with:

- A computer opponent.
- A best-of-three match mode.
- Local storage for saved scores.
- Sound effects.
- A theme switcher.
- An online multiplayer version using WebSockets.

## Lab Summary

This project shows the core loop of many simple web apps:

1. A Node.js server responds to browser requests.
2. HTML defines the structure.
3. CSS controls the presentation.
4. JavaScript manages interaction and state.

That pattern scales from tiny local games to larger applications, which makes this tic-tac-toe lab a compact and useful first web-server project.
