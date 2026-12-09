# Surfingkeys config

My Surfingkeys settings: Rosé Pine theme plus a KJV Bible lookup.

## Usage

In Surfingkeys, open the settings page and either:

- paste the contents of `surfingkeys.js` into the editor and click **Save**, or
- put the raw file URL in **Load settings from** and click **Save**.

Raw config: https://raw.githubusercontent.com/Legend28469/surfingkeys-config/main/surfingkeys.js

## KJV Bible lookup

Press `ob` in normal mode.

- Type a book, abbreviation, or reference (e.g. `joh`, `ps 23`, `1 cor 13:4`) for reference suggestions.
- Or type passage text (e.g. `in the beginning`, `love your enemies`) to search the KJV text; matching verses appear with a snippet.
- Suggestions update as you type.
- Press `Enter` to open the passage on BibleGateway in KJV.

Passage search uses BibleGateway's KJV quicksearch. The book/chapter/verse index is embedded in `surfingkeys.js`; `kjv-index.json` is the source data.
