# AURIO

A personal, mobile-first web music player inspired by Spotify—built with pure HTML, CSS, and vanilla JavaScript, styled in a **Velvet Obsidian, Dusty Purple, and Brushed Gold** theme.

**Live App:** [msubham06.github.io/AURIO](https://msubham06.github.io/AURIO/)

---

## Features

- **Mobile-First PWA:** Installable via **Add to Home Screen** on iOS and Android with full safe-area support, a floating frosted mini-player, swipe-to-skip gestures, and a drag-to-dismiss Now Playing sheet.
- **Playlists & Local Library:**
  - **Bollywood Desi Dance** — 79 party and dancefloor tracks.
  - **Live Concert** — Full-length live DJ sets.
  - **Liked Songs** — Saved locally per device via `localStorage`.
- **Offline Downloads (Cache API + Service Worker):** Download entire playlists or individual tracks to your device with live progress, play completely offline (including smooth seeking via `206 Partial Content` range support), and delete cached downloads anytime.
- **Sleep Timer:** Quick presets (10–60 min), custom minutes, **End of Track**, `+5m` extend, and a smooth 10-second volume fade-out before pausing.
- **Custom Bass Pusher & 3-Band EQ:** Powered by the Web Audio API with a 65 Hz sub-bass booster, Mid/Treble sliders, 5 presets (*Flat, Bollywood Club, Deep Sub, Party Punch, Vocal Clear*), and a built-in soft limiter.
- **Rich Playback Experience:** Per-song 1:1 covers with shimmer loaders, dynamic blurred backdrops, animated equalizer bars, shuffle/repeat, Up Next queue drawer, lock-screen Media Session controls, and desktop keyboard shortcuts (`Space`, `←/→`, `Shift + ←/→`, `M`, `L`).

---

## Project Structure

```text
AURIO/
├── index.html               # Single-file web app (UI, styles, audio & EQ engine)
├── sw.js                    # Service Worker for offline shell & cached MP3 streaming
├── manifest.json            # PWA manifest
├── tracks.json              # Playlist & track metadata
├── assets/                  # App icons & transparent AURIO mark
├── covers/                  # Playlist covers & per-song 1:1 thumbnails
└── audio/                   # Hosted MP3 tracks organized by playlist
```

---

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Audio & Offline:** HTML5 Audio, Web Audio API, Cache API, Service Worker, Media Session API
- **Hosting:** GitHub Pages

---

*Made by **Subham***