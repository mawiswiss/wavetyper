# Privacy

What the app and Lite send over the network, what they keep, and where. The
website's privacy policy states these facts as they are written here. A change
to any of them updates this file in the same change as the code.

## The desktop app

The app has no account, no analytics, no telemetry and no crash reporting.
Recordings, transcripts and corrections never leave the computer.

It goes online only to download, and only at these moments:

| When | From | What |
| --- | --- | --- |
| The person picks a setup or a model | `github.com` (the `models-v1` release) or `huggingface.co`, as `src-tauri/resources/models.json` lists per model | The model file |
| The person turns on speaker detection | `github.com` (the sherpa-onnx and parakeet.cpp releases) and `huggingface.co`, as `src-tauri/src/detection.rs` lists | The detection runtimes and models |
| The first start, or the first time Models opens after a start | `huggingface.co`, a range of a small model file | A speed test of at most 32 MB and 4 seconds, to estimate download times |
| Every start and once a day while open, unless "Check for updates on start" under Updates in About is off | `github.com/mawiswiss/wavetyper/releases/latest/download/latest.json` | Whether a newer version exists |
| The person clicks "Update and restart" | `github.com`, the release | The signed update |
| Official builds with Pro only: the person unlocks Pro, replaces a computer, removes Pro, clicks "Check licence", or installs an update while Pro is unlocked | `licence.wavetyper.com` | Sends the licence key, a one-way hash of the computer's identifier, a label made of the operating system and the processor name, and the app version. Receives a signed licence |

Each request carries what any download carries: the computer's IP address and
the file asked for. None carries a recording, a transcript or the name of a
person's file. Only the licence requests carry an identifier: the key, which
the payment provider Polar links to the buyer, and the computer's hash, which
counts the key's computers. The licence server passes both on to Polar and logs
neither. GitHub counts
the downloads of each release file, and shows only the totals. The
links in About and in the Pro dialog open in the person's browser, and only when
clicked. "Send feedback" opens a new email to `hello@wavetyper.com` in the
person's own mail app, which sends it only if they do.

The app keeps its data in its app data folder, which Tauri names after the
identifier `name.marcwieland.wavetyper`:

- `history.json`, and per run a transcript, its line timings and a scratch
  file under `transcripts/`, `times/` and `scratch/`.
- `models/`, the downloaded models, `custom-models.json` for model files the
  person added, which stay where they are, and the settings in
  `settings.json` and the webview's local storage.
- The desktop app does not copy a recording it is given. The history keeps
  the file's path.
- With Pro, the app records only after the person presses "Start recording",
  and only the sources they chose: the microphone, the computer's sound, or
  both. It keeps each as a WAV file under `recordings/<id>/` and transcribes
  it on the computer while it records. Nothing of it leaves the computer.
- With Pro unlocked, `licence.json` holds the key and the signed licence with
  the buyer's name. Removing Pro in the licence dialog deletes it.

Deleting an entry in History removes its transcript, and the recording too
when the app made it. Exports and a recording the person brought stay where
they are. A model's bin icon deletes the model file.

The log is a rotating file of at most 5 MB in the system's log folder, see
"If something goes wrong" in `docs/user-guide.md`. It holds file names, paths and
engine messages, with the home folder written as `~`. The app never sends it.
A person may attach it to a support request themselves.

## Lite

Lite transcribes in the browser and uploads nothing. Cloudflare serves it at
https://lite.wavetyper.com, and Cloudflare Web Analytics, turned on for that
host in the dashboard, counts its visits without cookies, see
`docs/browser.md`.

On the first transcription it downloads its model from `huggingface.co` and
the ONNX Runtime wasm from `cdn.jsdelivr.net`, about 593 MB together, every
file pinned in `src/lib/web/model.ts`. The browser keeps them in the origin
private file system, so they download once. Clearing the site's data removes
them. Lite keeps its settings in local storage. Transcripts stay in memory
and are gone when the tab closes, because Lite has no history.
