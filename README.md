# Tic-Tac-Toe (Human vs Computer)

Play Tic-Tac-Toe from the command line. The computer plays optimally using minimax. You can choose to be X or O. X goes first.

Files

Run (PowerShell / pwsh.exe)

```powershell
python .\tictactoe.py
```
## Quick start — Command line (PowerShell / pwsh)

This repository contains a simple Tic-Tac-Toe (X and O) game you can play against an optimal computer opponent.

Two playable variants are included:

- Command-line Python version (`tictactoe.py`) — choose to be X or O, X goes first.
- Web version (HTML/CSS/JS) — open `index.html` in a browser for a graphical interface (if present).

If you only care about playing the game, pick CLI or Web and follow the quick steps below.

1. Open PowerShell in the project folder.
2. Run the game:

```powershell
python .\tictactoe.py
```

3. When prompted, type `X` or `O` to choose your symbol. X always goes first.
4. Enter a number 1–9 to place your mark at the corresponding position:

```text
 1 | 2 | 3
 ---+---+---
 4 | 5 | 6
 ---+---+---
 7 | 8 | 9
```

5. Type `q`, `quit`, or press Ctrl+C to exit at any time.

## Quick start — Browser (if `index.html` exists)

1. If you have an `index.html` in this folder, you can open it directly in a modern browser, or serve the folder with a local HTTP server.

2. Serve the folder and open the page (PowerShell):

```powershell
# Start a simple HTTP server on port 8000
python -m http.server 8000
# Then open http://localhost:8000/index.html in your browser
```

3. Use the on-screen controls to pick X or O and click squares to play.

## Tests

There is a small test file `test_tictactoe.py` (uses pytest) that checks core logic (winner detection and a basic minimax response).

Run tests in PowerShell:

```powershell
pip install pytest
pytest -q
```

## Notes

- The computer opponent uses a minimax algorithm to play optimally — expect it to win or draw when playing perfectly.
- The CLI and web versions share the same game rules but separate implementations.

## Contributing / Extending

- Add a web UI if missing (`index.html`, `style.css`, `script.js`) or improve the current one.
- Add difficulty levels (randomized or depth-limited minimax) for an easier computer opponent.

Enjoy X and O!

Run tests (requires pytest)

```powershell
pip install pytest
pytest -q
```

Controls
- Enter a number 1-9 to place your mark on the board positions:

 1 | 2 | 3
 ---+---+---
 4 | 5 | 6
 ---+---+---
 7 | 8 | 9

Press 'q' or Ctrl+C to exit.

Web version

Open `index.html` in a browser (double-click or serve with a simple static server). Example (PowerShell):

```powershell
# quick server using Python 3
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Click X or O to choose your side and play.
