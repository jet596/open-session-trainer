# Session trainer

A free practice tool for futures traders. It replays the first 15 minutes after the **NY open (9:30 am ET)** and the **evening reopen (6 pm ET)** from real 1-minute bars, with the date hidden. You buy, sell and flatten on the chart; when the session ends you get the reveal, your trades marked on the chart, an automatic analysis, and a running report that coaches you on what's working and what's costing you.

Markets: **NQ, ES, CL, GC and Bitcoin** (CME micro and full contracts).

It's a web app you can install so it runs like a regular app, with no browser bar:

- **iPhone / iPad:** Share → **Add to Home Screen**
- **Android (Chrome):** menu → **Install app**
- **Windows / Mac (Chrome or Edge):** the install icon in the address bar, or the **Install** button in the app

Your history stays on your device (browser storage). Use **Export history** / **Import history** to back it up or move it.

## How it works

- **Train:** pick a market and pace, deal a random session, trade it. Size can change between trades.
- **Pace:** *Live* is real time throughout; *Quick* plays 3× while you're flat and real time once you're in. Fast-forward delays your entries in market time, so Live is the default (see below).
- **Review:** your focus for the next 10 sessions, what's working, what's costing you, and how your last focus moved. Filter by market.
- Fills are simulated from 1-minute bars: the path inside each bar is estimated from its open, high, low and close, with one tick of slippage per side and no commissions.

### Why Quick is only 3×

Fast-forward multiplies your reaction time in market time. With a 0.4–0.8 s reaction at 10×, 4–8 s of market passes before your click lands: at the NQ open that's roughly 8–11 points of typical movement, against 2–3 at real time. It also skips the flat stretches where patience gets trained. Practice transfers best when timing and information match the real thing (Pinder, Davids, Renshaw & Araújo, 2011, "representative learning design").

## Data

`data/<MARKET>.json` holds the sessions, refreshed daily by a GitHub Action (`.github/workflows/update-data.yml`) that runs `scripts/update_sessions.py` (Python standard library only) against Yahoo Finance 1-minute bars. Yahoo only serves about 30 days of 1-minute history, so the deck starts small and grows by one or two sessions per market per day.

Each session is `{d, k, c, b}`: date, `Morning` or `Evening`, up to 180 lead-in bars, and the 15 session bars, each `[open, high, low, close, volume]`.

Market data comes from Yahoo Finance and is subject to its terms; it's provided here for personal practice only.

## Running your own copy

1. Fork the repo and turn on GitHub Pages (Settings → Pages → deploy from `main`, root).
2. The data job runs on its own schedule; run it once by hand from the Actions tab if you like.
3. When you change the app, bump `VERSION` in `sw.js` so installed copies pick up the new files.

To run locally: `python -m http.server` in the folder, then open http://localhost:8000.

## Not financial advice

This is a practice simulator. Results in it don't predict live results.

## License

MIT
