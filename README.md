# AURIO — Personal Mobile-First PWA Music Player

**Live App:** [https://msubham06.github.io/AURIO/](https://msubham06.github.io/AURIO/)

AURIO is a lightweight, Spotify-inspired Progressive Web App (PWA) music player built with **pure HTML, CSS, and JavaScript** (zero frameworks or backend required), styled in a **Velvet Obsidian, Dusty Purple, and Brushed Gold** aesthetic.

> **Disclaimer:** Created purely as a personal project to learn how modern web apps and PWAs are built. Educational and personal demo only—no copyright infringement intended; all music, artwork, and media rights belong to their respective owners.

---

## Features

* **Mobile-First PWA (iPhone 16 Optimized):** Full-bleed standalone home-screen experience with Dynamic Island and home-indicator safe-area handling, swipe-left/right mini-player track skipping, and swipe-down Now Playing dismissal.
* **Background & Lock-Screen Playback:** Full Media Session API integration (`play`, `pause`, `next`, `previous`, scrubbing) with Dynamic Island & Lock Screen artwork and background auto-advance.
* **3-Column Tablet & Desktop Layout:** Persistent left navigation/library sidebar, center browsing viewport, and built-in right-hand **Now Playing / Up Next** player column.
* **Offline Playback & Storage Manager:** Download individual tracks or entire playlists to device cache (with live progress bar, cancel support, and delete/clear controls) using Cache API + HTTP `206 Partial Content` range support in `sw.js`.
* **Interactive Queue:** Drag-and-drop (`⋮⋮`) track reordering (touch & mouse), one-tap removal (`×`) for the current session, and an **+ Add Song** picker (`Play Next` or `Add to Queue`).
* **Custom Bass Pusher & 3-Band EQ:** Web Audio API equalizer with 65 Hz Sub-Bass Pusher (`0` to `+14 dB`), Mid, Treble, 5 presets (*Flat, Bollywood Club, Deep Sub, Party Punch, Vocal Clear*), and a built-in soft limiter to prevent distortion.
* **Sleep Timer:** 10 / 15 / 30 / 45 / 60 min presets, custom minutes, **End of Track** mode, `+5m` extend, and a smooth 10-second volume fade-out before pausing.
* **Classic Sound Wave Visualizer:** Swipe up on the album cover (or tap **Wave**) to switch between 1:1 cover art and a 26-bar segmented LED spectrum analyzer with falling peak-hold caps.
* **Unified Settings & Audio Hub:** Clean top-right Settings (`⚙`) menu housing EQ, Sleep Timer, Queue, Current Song Offline Save, Visual Mode, and Device Storage.
* **Local Persistence:** Liked Songs, volume, shuffle/repeat states, EQ settings, and last played track saved automatically via `localStorage`.

---

## Project Structure

```text
AURIO/
├── index.html                  # Complete app UI, theme, audio engine, EQ, sleep timer & visualizer
├── sw.js                       # Service Worker (offline audio streaming + app shell caching)
├── manifest.json               # PWA metadata & home-screen icons
├── tracks.json                 # Auto-generated playlist & track manifest (titles, covers, sizes)
├── README.md                   # Documentation & song-management guide
├── .gitignore                  # Keeps local Python scripts & zip bundles out of GitHub
├── assets/
│   ├── aurio-mark.png          # Transparent gold "A" logo (header & splash screen)
│   ├── icon-dark-192.png       # PWA icon (192x192)
│   └── icon-dark-512.png       # PWA icon (512x512)
├── covers/
│   ├── bollywood-desi-dance.jpg
│   ├── live-concert.jpg
│   └── tracks/                 # Per-song 400x400 square covers (<track-id>.jpg)
└── audio/
    ├── bollywood-desi-dance/   # MP3 tracks (128 kbps)
    └── live-concert/           # Full live DJ sets (128 kbps)
```

*(Local helper scripts kept outside Git via `.gitignore`: `add_song.py`, `download_music_library.py`, `download_covers.py`, `prepare_logo.py`.)*

---

## How to Add More Songs & Make Them Live

### Prerequisites (One-Time Setup on PC)
Make sure Python 3.10+, FFmpeg, `yt-dlp`, and `Pillow` are installed:

```powershell
pip install -U yt-dlp pillow
```

---

### Method 1: Quick All-in-One Script (`add_song.py`) — Recommended
This handles everything from YouTube link to live GitHub Pages deployment in one run:

1. Open the terminal in VS Code (`Ctrl + ~`) inside your `AURIO` folder and run:
   ```powershell
   python add_song.py
   ```
2. **Pick a playlist** by number (or press **`N`** to create a brand-new playlist).
3. **Paste a YouTube link** (or type a song name to search) and press **Enter**.
   * You can keep pasting multiple songs one after another.
   * Press **Enter** on a blank line when you're done adding songs.
4. **Confirm Title & Artist:** Press **Enter** to accept the auto-cleaned title/artist, or type your own.
   * The script automatically downloads the **128 kbps MP3** into `audio/<playlist>/`, crops a **400×400 1:1 cover** into `covers/tracks/`, and appends the song to `tracks.json`.
5. **Push Live:** When asked `Push to GitHub and make it live now? (y/n)`, type **`y`**.
   * It automatically runs `git add audio covers tracks.json`, commits, and pushes to `main`.

---

### Method 2: Manual / Batch Method (`download_music_library.py` + `download_covers.py`)
Use this if you want to paste a large list of YouTube links at once:

1. Open `download_music_library.py` and append your new tracks **at the very bottom** of a playlist's `"tracks"` list (always append to the bottom so existing track IDs, Liked Songs, and covers stay aligned):
   ```python
   ("Song Title", "Artist Name", "https://www.youtube.com/watch?v=YOUR_VIDEO_ID"),
   ```
2. Run both scripts in order (existing MP3s and covers are automatically skipped):
   ```powershell
   python download_music_library.py
   python download_covers.py
   ```
3. Push the new files to GitHub:
   ```bash
   git add audio covers tracks.json
   git commit -m "Add new songs"
   git push
   ```

---

### Adding a New Playlist Cover
If you create a new playlist (e.g., `id: "workout-mix"`):
1. Save a **1:1 square** image (`1000×1000 px`, `.jpg` or `.png`) inside `covers/` named `workout-mix.jpg`.
2. Push it alongside your tracks (`git add covers tracks.json && git commit -m "Add playlist cover" && git push`).

---

### Refreshing New Songs on Your iPhone
1. Wait **1–2 minutes** after `git push` for GitHub Pages to finish deploying (check the green checkmark in the **Actions** tab of `MSubham06/AURIO`).
2. Swipe **AURIO** closed from the iPhone app switcher and reopen it from your Home Screen while online.
3. Because `sw.js` fetches `tracks.json` **network-first**, new songs and covers appear automatically—no need to delete or re-add the Home Screen app.

---

## Limits & Troubleshooting

* **GitHub Pages Storage Limits:**
  * **1 GB** hard limit for the published GitHub Pages site (keep an eye on total MB printed by `add_song.py`).
  * **100 MB** hard limit per individual file (for 2+ hour DJ sets, encode at `96K` if needed).
* **Large Push Stalls or Times Out:** Run once before pushing:
  ```bash
  git config http.postBuffer 524288000
  git push
  ```
* **YouTube Download Error (`403` / signature issue):** Update `yt-dlp` and retry:
  ```powershell
  pip install -U yt-dlp
  ```
* **Updating App UI (`index.html`):** If you edit the HTML/CSS/JS design itself, bump the `APP_CACHE` version string (e.g., `aurio-app-shell-v8` → `v9`) in both `index.html` and `sw.js` so installed PWAs refresh their cached UI immediately.

---

## Local Testing & Installing on Phone

* **Test Locally:** Open `index.html` with VS Code **Live Server**, or run `python -m http.server 8000` and open `http://localhost:8000`. *(Do not double-click `index.html` directly via `file:///`, as browsers block `tracks.json` and offline Cache API over file URLs.)*
* **Install on iPhone:** Open [https://msubham06.github.io/AURIO/](https://msubham06.github.io/AURIO/) in **Safari** → tap **Share** → **Add to Home Screen**.

---

Made by **Subham**
