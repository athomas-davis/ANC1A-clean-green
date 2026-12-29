# Columbia Heights Clean and Green

Map, records, work plans and cleanup tools for Columbia Heights. Static files; nothing to build. For GitHub Pages, put everything here at the top of the repository.

| To change | Edit |
|---|---|
| Page text and layout | the first part of `index.html`, up to `</x-dc>` |
| Work plans, commissioners, request types, forms, scoring | the script at the bottom of `index.html` (`SUBAREAS`, `ROSTER`, `CATS`, `NEEDS`, `BAL_CFG`) |
| Colors and type | `css/app.css` (colors are named at the top) |
| Logo | `img/`. Redraw with `node scripts/logo.js scripts/letters.json` |

`node scripts/bundle.js out.html` packs everything into one file.

Cleanups, support requests and news notes are saved in the visitor's own browser under the same names as the earlier version, so entries made at the same web address carry over. Browsers keep them separately for each address.

`ROSTER` changes to the 2027-2029 commissioners at noon on January 2, 2027. Names came from openanc.org: confirm them, then add officer roles and phone numbers.
