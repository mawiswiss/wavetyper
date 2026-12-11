# Editions

wavetyper is one app with two editions. Free is this repository, open source
under MIT. Pro is a private module, planned for app version 1.0. The official
installer will contain it, locked, and a licence key unlocks it in place.
The key is checked online when Pro is unlocked and before each update, and Pro
works offline in between. Building this repository gives the free app. The iPhone and Android
apps exist only as official builds for the stores. A store lets a phone app
unlock features through its own in-app purchase alone, so Pro stays off on
phones until it can be bought that way.

## The line

Free covers everything one person needs to transcribe one recording well: read
it, play it, correct it and export it in the standard formats. Anything that
makes results better, faster or safer is free as well.

Pro saves time for people who process many recordings or hand results on to
others: documents, automation, adapting to a field, local language models, and
rolling the app out in an organisation.

What is free stays free. A feature that shipped in the free app never moves to
Pro.

| Free | Pro |
|---|---|
| Transcription with every listed model and any model file | Word, Markdown and PDF export with speakers and timecodes |
| New models and languages | Word layouts for handing in: numbered lines, numbered turns, a commentary column |
| Speed, such as the CoreML encoder | Names replaced in the exported copy |
| Speaker detection, also within one track | A series of recordings, and a session made of several files |
| Editor, player, search, history, transcribing again | A batch queue and watched folders |
| Text, SRT and WebVTT export | Custom vocabulary for names and terms |
| Converting a Hugging Face model, a remote model list | Translation, by Whisper or a local language model |
| The mobile app for iPhone and Android, see `docs/mobile.md` | Summaries, minutes and questions to a transcript, with a local language model |
| Sending a recording from the phone to the desktop, see `docs/handover.md` | Several keys in one purchase and an installer with preset models and settings, for institutes and organisations |
| Playing a recording kept as several track files, in step | Recording the microphone and the computer's sound in the app, with the text while people talk |
| | A floating bar and subtitles on top of every app while recording, kept out of screen shares |

## In this repository

Pro features are not built here. A new feature that falls on the Pro side of the
line, listed or not, is a question for the maintainer before any code.
