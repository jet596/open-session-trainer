# Session trainer

A free practice tool for futures traders. It replays 15 minutes of the market, at a **random time of day** or only at the **NY open (9:30 am ET)** and **evening reopen (6 pm ET)**, from real 1-minute bars, with the date hidden. You buy, sell and flatten on the chart; when the session ends you get the reveal, your trades marked on the chart, an automatic analysis, and a running report that coaches you on what's working and what's costing you.

Markets: **NQ, ES, CL, GC and Bitcoin** (CME micro and full contracts).

**Download the app:**

| Device | Download | First run |
|---|---|---|
| Windows | [Session-Trainer-Windows.exe](https://github.com/jet596/open-session-trainer/releases/latest/download/Session-Trainer-Windows.exe) | If Windows says it protected your PC (the app isn't signed): **More info → Run anyway** |
| Mac | [Session-Trainer-Mac.dmg](https://github.com/jet596/open-session-trainer/releases/latest/download/Session-Trainer-Mac.dmg) | Drag to Applications, then **right-click → Open** the first time (not signed by Apple) |
| Linux | [Session-Trainer-Linux.AppImage](https://github.com/jet596/open-session-trainer/releases/latest/download/Session-Trainer-Linux.AppImage) | Make it executable, then run it |
| Android | [Session-Trainer-Android.apk](https://github.com/jet596/open-session-trainer/releases/latest/download/Session-Trainer-Android.apk) | Open it on the phone and allow installing from that source |
| iPhone / iPad | Open the [site](https://jet596.github.io/open-session-trainer/) in Safari | Share → **Add to Home Screen** |

The apps open the live trainer, so new sessions and fixes arrive without reinstalling, and it keeps working offline once it has loaded. You can also install it straight from the [site](https://jet596.github.io/open-session-trainer/) in Chrome or Edge (the install icon in the address bar).

Your history stays on your device. Turn on **Review → Sync across devices** to share it between your phone and computer through a secret gist on your own GitHub account, or use **Export history** / **Import history**.

## How it works

- **Train:** pick a market and pace, deal a random session, trade it. Size can change between trades.
- **Pace:** *Live* is real time throughout; *Quick* plays 3× while you're flat and real time once you're in. Fast-forward delays your entries in market time, so Live is the default (see below).
- **Review:** your focus for the next 10 sessions, what's working, what's costing you, and how your last focus moved. Filter by market.
- Fills are simulated from 1-minute bars: the path inside each bar is estimated from its open, high, low and close, with one tick of slippage per side and no commissions.

### Stops and results

Every trade gets a stop by itself: 12.5 points on NQ, 3 on ES and GC, 0.15 on CL, 50 on BTC. Once you're up by the same distance it moves to breakeven, then it trails in steps of that size. Change the distance in Setup, or set it to 0 to trade without one. Each trade is graded: a **strike** lost, a **foul ball** got out around breakeven, a **base hit** made at least one stop-length or was stopped out in profit. Review also shows how fast the market was moving in the 3 minutes before you got in.

### Why Quick is only 3×

Fast-forward multiplies your reaction time in market time. With a 0.4–0.8 s reaction at 10×, 4–8 s of market passes before your click lands: at the NQ open that's roughly 8–11 points of typical movement, against 2–3 at real time. It also skips the flat stretches where patience gets trained. Practice transfers best when timing and information match the real thing (Pinder, Davids, Renshaw & Araújo, 2011, "representative learning design").

## Data

`data/<MARKET>.json` holds the sessions, refreshed daily by a GitHub Action (`.github/workflows/update-data.yml`) that runs `scripts/update_sessions.py` (Python standard library only) against Yahoo Finance 1-minute bars. Yahoo only serves about 30 days of 1-minute history, so the deck starts small and grows by one or two sessions per market per day.

Each session is `{d, k, c, b}`: date, `Morning` or `Evening`, up to 600 lead-in bars, and the 15 session bars, each `[open, high, low, close, volume]`.

`data/days/<MARKET>/` holds every bar as full trading days, one file per month, so sessions can start at any time of day: `{"2026-12-01": [[minute after midnight ET, open, high, low, close, volume], ...]}`.

Market data comes from Yahoo Finance and is subject to its terms; it's provided here for personal practice only.

## Running your own copy

1. Fork the repo and turn on GitHub Pages (Settings → Pages → deploy from `main`, root).
2. The data job runs on its own schedule; run it once by hand from the Actions tab if you like.
3. When you change the app, bump `VERSION` in `sw.js` so installed copies pick up the new files.

To run locally: `python -m http.server` in the folder, then open http://localhost:8000.

## Not financial advice

This is a practice simulator. Results in it don't predict live results.

## Building the apps

The wrappers live in `apps/desktop` (Electron) and `apps/android` (Capacitor). Run **Actions → Build apps → Run workflow** to build all four and publish them as the latest release. They load the live site, so only changes to the wrappers themselves need a new build.

## License

MIT
