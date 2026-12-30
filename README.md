# GBP Crane Calculator Crawler

Ground bearing pressure calculator for crawler cranes. English and Bahasa Indonesia, works on a phone.

| Crane | Booms | Superlift |
|---|---|---|
| XCMG XGC400-I (400 t) | Heavy, light, tower jib | Yes |
| Kobelco SL6000 (550 t) | Heavy duty, standard, long, luffing jib | HL mast, SHL with pallet |
| Demag CC 2400-1 (400 t) | SH, SH/LH, SGL, SW luffing jib | Yes |

Fixed jibs for the SL6000 and CC 2400-1 are not included.

> **Planning tool only.** It does not replace the crane's load moment limiter, the manufacturer's charts or an engineer's approval. Wind, slope, travel and dynamic effects are not calculated.

## Run it

The page loads its data over HTTP, so opening `index.html` by double-click does not work.

```
python3 -m http.server 8000
```

Then open http://localhost:8000. There is nothing to install or build. It can also be hosted as it is on GitHub Pages (Settings, Pages, branch `main`, folder `/`).

The PDF button loads jsPDF from cdnjs, so it needs internet.

## What is assumed

Every crane value has a source and a status in the app, and results stay marked UNVERIFIED until you confirm them. Check these first:

- **SL6000 and CC 2400-1 boom, jib and superlift mast weights** are mostly worked back from the load charts, not published.
- **SL6000 crawler weight** (2 x 40 t) comes from a web search summary.
- **CC 2400-1 shoe width** is set to 1.2 m. 1.0 m and 1.5 m are optional: measure your crane.
- **XGC400-I track spacing** (7.2 m) is assumed.
- **Superlift weight picked up:** the SL6000 and CC 2400-1 charts only give the maximum. The app estimates the rest; enter the crane computer's figure in More options.
- **Mat strengths** are typical values, not certificates.

Between two chart radii the lower capacity is used. A blank chart cell means lifting is not allowed.

## Files

- `engine.js`: calculation only. `app.js`, `index.html`: the page.
- `cranes.json`: the crane list. Each crane has a data file and a chart file.
- `mats.json`: mat materials.
- `engine.test.js`: tests, run with `node --test engine.test.js`.
- `source/`: scripts that made the data files. For reference: they need the manufacturers' PDFs and intermediate files, which are not included.

Crane names and load chart data belong to their manufacturers. This project is not affiliated with them.
