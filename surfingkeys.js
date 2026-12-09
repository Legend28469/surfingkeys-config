// name: Rosé Pine
// author: thuanowa
// license: unlicense
// upstream: https://github.com/rose-pine/surfingkeys/blob/main/dist/rose-pine.conf
// blurb: All natural pine, faux fur and a bit of soho vibes for the classy minimalist

const hintsCss =
  "font-size: 13pt; font-family: 'JetBrains Mono NL', 'Cascadia Code', 'Helvetica Neue', Helvetica, Arial, sans-serif; border: 0px; color: #e0def4 !important; background: #191724; background-color: #191724";

api.Hints.style(hintsCss);
api.Hints.style(hintsCss, "text");

settings.theme = `
  .sk_theme {
    background: #191724;
    color: #e0def4;
  }
  .sk_theme input {
    color: #e0def4;
  }
  .sk_theme .url {
    color: #c4a7e7;
  }
  .sk_theme .annotation {
    color: #ebbcba;
  }
  .sk_theme kbd {
    background: #26233a;
    color: #e0def4;
  }
  .sk_theme .frame {
    background: #1f1d2e;
  }
  .sk_theme .omnibar_highlight {
    color: #403d52;
  }
  .sk_theme .omnibar_folder {
    color: #e0def4;
  }
  .sk_theme .omnibar_timestamp {
    color: #9ccfd8;
  }
  .sk_theme .omnibar_visitcount {
    color: #9ccfd8;
  }
  .sk_theme .prompt, .sk_theme .resultPage {
    color: #e0def4;
  }
  .sk_theme .feature_name {
    color: #e0def4;
  }
  .sk_theme .separator {
    color: #524f67;
  }
  body {
    margin: 0;

    font-family: "JetBrains Mono NL", "Cascadia Code", "Helvetica Neue", Helvetica, Arial, sans-serif;
    font-size: 12px;
  }
  #sk_omnibar {
    overflow: hidden;
    position: fixed;
    width: 80%;
    max-height: 80%;
    left: 10%;
    text-align: left;
    box-shadow: 0px 2px 10px #21202e;
    z-index: 2147483000;
  }
  .sk_omnibar_middle {
    top: 10%;
    border-radius: 4px;
  }
  .sk_omnibar_bottom {
    bottom: 0;
    border-radius: 4px 4px 0px 0px;
  }
  #sk_omnibar span.omnibar_highlight {
    text-shadow: 0 0 0.01em;
  }
  #sk_omnibarSearchArea .prompt, #sk_omnibarSearchArea .resultPage {
    display: inline-block;
    font-size: 20px;
    width: auto;
  }
  #sk_omnibarSearchArea>input {
    display: inline-block;
    width: 100%;
    flex: 1;
    font-size: 20px;
    margin-bottom: 0;
    padding: 0px 0px 0px 0.5rem;
    background: transparent;
    border-style: none;
    outline: none;
  }
  #sk_omnibarSearchArea {
    display: flex;
    align-items: center;
    border-bottom: 1px solid #524f67;
  }
  .sk_omnibar_middle #sk_omnibarSearchArea {
    margin: 0.5rem 1rem;
  }
  .sk_omnibar_bottom #sk_omnibarSearchArea {
    margin: 0.2rem 1rem;
  }
  .sk_omnibar_middle #sk_omnibarSearchResult>ul {
    margin-top: 0;
  }
  .sk_omnibar_bottom #sk_omnibarSearchResult>ul {
    margin-bottom: 0;
  }
  #sk_omnibarSearchResult {
    max-height: 60vh;
    overflow: hidden;
    margin: 0rem 0.6rem;
  }
  #sk_omnibarSearchResult:empty {
    display: none;
  }
  #sk_omnibarSearchResult>ul {
    padding: 0;
  }
  #sk_omnibarSearchResult>ul>li {
    padding: 0.2rem 0rem;
    display: block;
    max-height: 600px;
    overflow-x: hidden;
    overflow-y: auto;
  }
  .sk_theme #sk_omnibarSearchResult>ul>li:nth-child(odd) {
    background: #1f1d2e;
  }
  .sk_theme #sk_omnibarSearchResult>ul>li.focused {
    background: #26233a;
  }
  .sk_theme #sk_omnibarSearchResult>ul>li.window {
    border: 2px solid #524f67;
    border-radius: 8px;
    margin: 4px 0px;
  }
  .sk_theme #sk_omnibarSearchResult>ul>li.window.focused {
    border: 2px solid #c4a7e7;
  }
  .sk_theme div.table {
    display: table;
  }
  .sk_theme div.table>* {
    vertical-align: middle;
    display: table-cell;
  }
  #sk_omnibarSearchResult li div.title {
    text-align: left;
  }
  #sk_omnibarSearchResult li div.url {
    font-weight: bold;
    white-space: nowrap;
  }
  #sk_omnibarSearchResult li.focused div.url {
    white-space: normal;
  }
  #sk_omnibarSearchResult li span.annotation {
    float: right;
  }
  #sk_omnibarSearchResult .tab_in_window {
    display: inline-block;
    padding: 5px;
    margin: 5px;
    box-shadow: 0px 2px 10px #21202e;
  }
  #sk_status {
    position: fixed;
    bottom: 0;
    right: 20%;
    z-index: 2147483000;
    padding: 4px 8px 0 8px;
    border-radius: 4px 4px 0px 0px;
    border: 1px solid #524f67;
    font-size: 12px;
  }
  #sk_status>span {
    line-height: 16px;
  }
  .expandRichHints span.annotation {
    padding-left: 4px;
    color: #ebbcba;
  }
  .expandRichHints .kbd-span {
    min-width: 30px;
    text-align: right;
    display: inline-block;
  }
  .expandRichHints kbd>.candidates {
    color: #e0def4;
    font-weight: bold;
  }
  .expandRichHints kbd {
    padding: 1px 2px;
  }
  #sk_find {
    border-style: none;
    outline: none;
  }
  #sk_keystroke {
    padding: 6px;
    position: fixed;
    float: right;
    bottom: 0px;
    z-index: 2147483000;
    right: 0px;
    background: #191724;
    color: #e0def4;
  }
  #sk_usage, #sk_popup, #sk_editor {
    overflow: auto;
    position: fixed;
    width: 80%;
    max-height: 80%;
    top: 10%;
    left: 10%;
    text-align: left;
    box-shadow: #21202e;
    z-index: 2147483298;
    padding: 1rem;
  }
  #sk_nvim {
    position: fixed;
    top: 10%;
    left: 10%;
    width: 80%;
    height: 30%;
  }
  #sk_popup img {
    width: 100%;
  }
  #sk_usage>div {
    display: inline-block;
    vertical-align: top;
  }
  #sk_usage .kbd-span {
    width: 80px;
    text-align: right;
    display: inline-block;
  }
  #sk_usage .feature_name {
    text-align: center;
    padding-bottom: 4px;
  }
  #sk_usage .feature_name>span {
    border-bottom: 2px solid #524f67;
  }
  #sk_usage span.annotation {
    padding-left: 32px;
    line-height: 22px;
  }
  #sk_usage * {
    font-size: 10pt;
  }
  kbd {
    white-space: nowrap;
    display: inline-block;
    padding: 3px 5px;
    font: 11px "JetBrains Mono NL", "Cascadia Code", "Helvetica Neue", Helvetica, Arial, sans-serif;
    line-height: 10px;
    vertical-align: middle;
    border: solid 1px #524f67;
    border-bottom-lolor: #524f67;
    border-radius: 3px;
    box-shadow: inset 0 -1px 0 #21202e;
  }
  #sk_banner {
    padding: 0.5rem;
    position: fixed;
    left: 10%;
    top: -3rem;
    z-index: 2147483000;
    width: 80%;
    border-radius: 8px 8px 8px 8px;
    border: 2px solid #ebbcba;
	color: #f6c177;
    text-align: center;
    background: #191724;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
  }
  #sk_tabs {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: transparent;
    overflow: auto;
    z-index: 2147483000;
  }
  div.sk_tab {
    display: inline-flex;
    height: 28px;
    width: 202px;
    justify-content: space-between;
    align-items: center;
    flex-direction: row-reverse;
    border-radius: 3px;
    padding: 10px 20px;
    margin: 5px;
    background: -webkit-gradient(linear, left top, left bottom, color-stop(0%,#191724), color-stop(100%,#191724));
    box-shadow: 0px 3px 7px 0px #21202e;
  }
  div.sk_tab_wrap {
    display: inline-block;
    flex: 1;
  }
  div.sk_tab_icon {
    display: inline-block;
    vertical-align: middle;
  }
  div.sk_tab_icon>img {
    width: 18px;
  }
  div.sk_tab_title {
    width: 150px;
    display: inline-block;
    vertical-align: middle;
    font-size: 10pt;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    padding-left: 5px;
    color: #e0def4;
  }
  div.sk_tab_url {
    font-size: 10pt;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    color: #c4a7e7;
  }
  div.sk_tab_hint {
    display: inline-block;
    float:right;
    font-size: 10pt;
    font-weight: bold;
    padding: 0px 2px 0px 2px;
    background: -webkit-gradient(linear, left top, left bottom, color-stop(0%,#191724), color-stop(100%,#191724));
    color: #e0def4;
    border: solid 1px #524f67;
    border-radius: 3px;
    box-shadow: #21202e;
  }
  #sk_tabs.vertical div.sk_tab_hint {
    position: initial;
    margin-inline: 0;
  }
  div.tab_rocket {
    display: none;
  }
  #sk_bubble {
    position: absolute;
    padding: 9px;
    border: 1px solid #524f67;
    border-radius: 4px;
    box-shadow: 0 0 20px #21202e;
    color: #e0def4;
    background-color: #191724;
    z-index: 2147483000;
    font-size: 14px;
  }
  #sk_bubble .sk_bubble_content {
    overflow-y: scroll;
    background-size: 3px 100%;
    background-position: 100%;
    background-repeat: no-repeat;
  }
  .sk_scroller_indicator_top {
    background-image: linear-gradient(#191724, transparent);
  }
  .sk_scroller_indicator_middle {
    background-image: linear-gradient(transparent, #191724, transparent);
  }
  .sk_scroller_indicator_bottom {
    background-image: linear-gradient(transparent, #191724);
  }
  #sk_bubble * {
    color: #e0def4 !important;
  }
  div.sk_arrow>div:nth-of-type(1) {
    left: 0;
    position: absolute;
    width: 0;
    border-left: 12px solid transparent;
    border-right: 12px solid transparent;
    background: transparent;
  }
  div.sk_arrow[dir=down]>div:nth-of-type(1) {
    border-top: 12px solid #524f67;
  }
  div.sk_arrow[dir=up]>div:nth-of-type(1) {
    border-bottom: 12px solid #524f67;
  }
  div.sk_arrow>div:nth-of-type(2) {
    left: 2px;
    position: absolute;
    width: 0;
    border-left: 10px solid transparent;
    border-right: 10px solid transparent;
    background: transparent;
  }
  div.sk_arrow[dir=down]>div:nth-of-type(2) {
    border-top: 10px solid #e0def4;
  }
  div.sk_arrow[dir=up]>div:nth-of-type(2) {
    top: 2px;
    border-bottom: 10px solid #e0def4;
  }
  .ace_editor.ace_autocomplete {
    z-index: 2147483300 !important;
    width: 80% !important;
  }
  @media only screen and (max-width: 767px) {
    #sk_omnibar {
      width: 100%;
      left: 0;
    }
    #sk_omnibarSearchResult {
      max-height: 50vh;
      overflow: scroll;
    }
    .sk_omnibar_bottom #sk_omnibarSearchArea {
      margin: 0;
      padding: 0.2rem;
    }
  }
`;

// ---- KJV Bible lookup (key: ob) ----
// Opens the omnibar with reference suggestions and full-text passage
// suggestions. Typing a reference (e.g. "ps 23", "1 cor 13:4") suggests
// passages from the local book index; typing prose ("in the beginning")
// searches BibleGateway's KJV quicksearch and suggests matching verses.
// Enter opens the passage on BibleGateway in KJV.
settings.omnibarSuggestion = true;
settings.omnibarSuggestionTimeout = 300;

var KJV_BOOKS = [{"n":"Genesis","a":"gn","k":["gen","ge","gn"],"c":[31,25,24,26,32,22,24,22,29,32,32,20,18,24,21,16,27,33,38,18,34,24,20,67,34,35,46,22,35,43,55,32,20,31,29,43,36,30,23,23,57,38,34,34,28,34,31,22,33,26]},{"n":"Exodus","a":"ex","k":["ex","exo","exod"],"c":[22,25,22,31,23,30,25,32,35,29,10,51,22,31,27,36,16,27,25,26,36,31,33,18,40,37,21,43,46,38,18,35,23,35,35,38,29,31,43,38]},{"n":"Leviticus","a":"lv","k":["lev","lv"],"c":[17,16,17,35,19,30,38,36,24,20,47,8,59,57,33,34,16,30,37,27,24,33,44,23,55,46,34]},{"n":"Numbers","a":"nm","k":["num","nm"],"c":[54,34,51,49,31,27,89,26,23,36,35,16,33,45,41,50,13,32,22,29,35,41,30,25,18,65,23,31,40,16,54,42,56,29,34,13]},{"n":"Deuteronomy","a":"dt","k":["deut","dt","deu"],"c":[46,37,29,49,33,25,26,20,29,22,32,32,18,29,23,22,20,22,21,20,23,30,25,22,19,19,26,68,29,20,30,52,29,12]},{"n":"Joshua","a":"js","k":["josh","jos"],"c":[18,24,17,24,15,27,26,35,27,43,23,24,33,15,63,10,18,28,51,9,45,34,16,33]},{"n":"Judges","a":"jz","k":["judg","jdg","jgs"],"c":[36,23,31,24,31,40,25,35,57,18,40,15,25,20,20,31,13,31,30,48,25]},{"n":"Ruth","a":"rt","k":["ruth","rut"],"c":[22,23,18,22]},{"n":"1 Samuel","a":"1sm","k":["1sam","1sm","1sa"],"c":[28,36,21,22,12,21,17,22,27,27,15,25,23,52,35,23,58,30,24,42,15,23,29,22,44,25,12,25,11,31,13]},{"n":"2 Samuel","a":"2sm","k":["2sam","2sm","2sa"],"c":[27,32,39,12,25,23,29,18,13,19,27,31,39,33,37,23,29,33,43,26,22,51,39,25]},{"n":"1 Kings","a":"1rs","k":["1kgs","1kg","1ki"],"c":[53,46,28,34,18,38,51,66,28,29,43,33,34,31,34,34,24,46,21,43,29,53]},{"n":"2 Kings","a":"2rs","k":["2kgs","2kg","2ki"],"c":[18,25,27,44,27,33,20,29,37,36,21,21,25,29,38,20,41,37,37,21,26,20,37,20,30]},{"n":"1 Chronicles","a":"1cr","k":["1chr","1ch","1cr"],"c":[54,55,24,43,26,81,40,40,44,14,47,40,14,17,29,43,27,17,19,8,30,19,32,31,31,32,34,21,30]},{"n":"2 Chronicles","a":"2cr","k":["2chr","2ch","2cr"],"c":[17,18,17,22,14,42,22,18,31,19,23,16,22,15,19,14,19,34,11,37,20,12,21,27,28,23,9,27,36,27,21,33,25,33,27,23]},{"n":"Ezra","a":"ed","k":["ezra","ezr"],"c":[11,70,13,24,17,22,28,36,15,44]},{"n":"Nehemiah","a":"ne","k":["neh","ne"],"c":[11,20,32,23,19,19,73,18,38,39,36,47,31]},{"n":"Esther","a":"et","k":["esth","est"],"c":[22,23,15,17,14,14,10,17,32,3]},{"n":"Job","a":"jó","k":["job"],"c":[22,13,26,21,27,30,21,22,35,22,20,25,28,22,35,22,16,21,29,29,34,30,17,25,6,14,23,28,25,31,40,22,33,37,16,33,24,41,30,24,34,17]},{"n":"Psalms","a":"sl","k":["ps","psa","psalm","psalms","pss"],"c":[6,12,8,8,12,10,17,9,20,18,7,8,6,7,5,11,15,50,14,9,13,31,6,10,22,12,14,9,11,12,24,11,22,22,28,12,40,22,13,17,13,11,5,26,17,11,9,14,20,23,19,9,6,7,23,13,11,11,17,12,8,12,11,10,13,20,7,35,36,5,24,20,28,23,10,12,20,72,13,19,16,8,18,12,13,17,7,18,52,17,16,15,5,23,11,13,12,9,9,5,8,28,22,35,45,48,43,13,31,7,10,10,9,8,18,19,2,29,176,7,8,9,4,8,5,6,5,6,8,8,3,18,3,3,21,26,9,8,24,13,10,7,12,15,21,10,20,14,9,6]},{"n":"Proverbs","a":"pv","k":["prov","pro","prv"],"c":[33,22,35,27,23,35,27,36,18,32,31,28,25,35,33,33,28,24,29,30,31,29,35,34,28,28,27,28,27,33,31]},{"n":"Ecclesiastes","a":"ec","k":["eccl","ecc","ec"],"c":[18,26,22,16,20,12,29,17,18,20,10,14]},{"n":"Song of Solomon","a":"ct","k":["song","sos","canticles","song of songs","songofsongs","song of solomon","songofsolomon"],"c":[17,17,11,16,16,13,13,14]},{"n":"Isaiah","a":"is","k":["isa","is"],"c":[31,22,26,6,30,13,25,22,21,34,16,6,22,32,9,14,14,7,25,6,17,25,18,23,12,21,13,29,24,33,9,20,24,17,10,22,38,22,8,31,29,25,28,28,25,13,15,22,26,11,23,15,12,17,13,12,21,14,21,22,11,12,19,12,25,24]},{"n":"Jeremiah","a":"jr","k":["jer","je"],"c":[19,37,25,31,31,30,34,22,26,25,23,17,27,22,21,21,27,23,15,18,14,30,40,10,38,24,22,17,32,24,40,44,26,22,19,32,21,28,18,16,18,22,13,30,5,28,7,47,39,46,64,34]},{"n":"Lamentations","a":"lm","k":["lam","la"],"c":[22,22,66,22,22]},{"n":"Ezekiel","a":"ez","k":["ezek","eze","ezk"],"c":[28,10,27,17,17,14,27,18,11,22,25,28,23,23,8,63,24,32,14,49,32,31,49,27,17,21,36,26,21,26,18,32,33,31,15,38,28,23,29,49,26,20,27,31,25,24,23,35]},{"n":"Daniel","a":"dn","k":["dan","dn"],"c":[21,49,30,37,31,28,28,27,27,21,45,13]},{"n":"Hosea","a":"os","k":["hos","ho"],"c":[11,23,5,19,15,11,16,14,17,15,12,14,16,9]},{"n":"Joel","a":"jl","k":["joel","jl"],"c":[20,32,21]},{"n":"Amos","a":"am","k":["amos","am"],"c":[15,16,15,13,27,14,17,14,15]},{"n":"Obadiah","a":"ob","k":["obad","oba","ob"],"c":[21]},{"n":"Jonah","a":"jn","k":["jonah","jon"],"c":[17,10,10,11]},{"n":"Micah","a":"mq","k":["mic","mi"],"c":[16,13,12,13,15,16,20]},{"n":"Nahum","a":"na","k":["nah","na"],"c":[15,13,19]},{"n":"Habakkuk","a":"hc","k":["hab","hb"],"c":[17,20,19]},{"n":"Zephaniah","a":"sf","k":["zeph","zep"],"c":[18,15,20]},{"n":"Haggai","a":"ag","k":["hag","hg"],"c":[15,23]},{"n":"Zechariah","a":"zc","k":["zech","zec","zc"],"c":[21,13,10,14,11,15,14,23,17,12,17,14,9,21]},{"n":"Malachi","a":"ml","k":["mal","ml"],"c":[14,17,18,6]},{"n":"Matthew","a":"mt","k":["matt","mat","mt"],"c":[25,23,17,25,48,34,29,34,38,42,30,50,58,36,39,28,27,35,30,34,46,46,39,51,46,75,66,20]},{"n":"Mark","a":"mc","k":["mark","mk","mrk"],"c":[45,28,35,41,43,56,37,38,50,52,33,44,37,72,47,20]},{"n":"Luke","a":"lc","k":["luke","luk","lk"],"c":[80,52,38,44,39,49,50,56,62,42,54,59,35,35,32,31,37,43,48,47,38,71,56,53]},{"n":"John","a":"jo","k":["john","jhn","jn"],"c":[51,25,36,54,47,71,53,59,41,42,57,50,38,31,27,33,26,40,42,31,25]},{"n":"Acts","a":"atos","k":["acts","act","ac"],"c":[26,47,26,37,42,15,60,40,43,48,30,25,52,28,41,40,34,28,41,38,40,30,35,27,27,32,44,31]},{"n":"Romans","a":"rm","k":["rom","ro"],"c":[32,29,31,25,21,23,25,39,33,21,36,21,14,23,33,27]},{"n":"1 Corinthians","a":"1co","k":["1cor","1co","1 cor"],"c":[31,16,23,21,13,20,40,13,27,33,34,31,13,40,58,24]},{"n":"2 Corinthians","a":"2co","k":["2cor","2co","2 cor"],"c":[24,17,18,18,21,18,16,24,15,18,33,21,14]},{"n":"Galatians","a":"gl","k":["gal","ga"],"c":[24,21,29,31,26,18]},{"n":"Ephesians","a":"ef","k":["eph","ep"],"c":[23,22,21,32,33,24]},{"n":"Philippians","a":"fp","k":["phil","php","phl"],"c":[30,30,21,23]},{"n":"Colossians","a":"cl","k":["col","co"],"c":[29,23,25,18]},{"n":"1 Thessalonians","a":"1ts","k":["1thess","1thes","1th"],"c":[10,20,13,18,28]},{"n":"2 Thessalonians","a":"2ts","k":["2thess","2thes","2th"],"c":[12,17,18]},{"n":"1 Timothy","a":"1tm","k":["1tim","1ti"],"c":[20,15,16,16,25,21]},{"n":"2 Timothy","a":"2tm","k":["2tim","2ti"],"c":[18,26,17,22]},{"n":"Titus","a":"tt","k":["titus","tit"],"c":[16,15,15]},{"n":"Philemon","a":"fm","k":["philem","phlm","phm"],"c":[25]},{"n":"Hebrews","a":"hb","k":["heb","hb"],"c":[14,18,19,16,14,20,28,13,28,39,40,29,25]},{"n":"James","a":"tg","k":["jas","jam","jm"],"c":[27,26,18,17,20]},{"n":"1 Peter","a":"1pe","k":["1pet","1pe"],"c":[25,25,22,19,14]},{"n":"2 Peter","a":"2pe","k":["2pet","2pe"],"c":[21,22,18]},{"n":"1 John","a":"1jo","k":["1john","1jn","1jo"],"c":[10,29,24,21,21]},{"n":"2 John","a":"2jo","k":["2john","2jn","2jo"],"c":[13]},{"n":"3 John","a":"3jo","k":["3john","3jn","3jo"],"c":[14]},{"n":"Jude","a":"jd","k":["jude","jud"],"c":[25]},{"n":"Revelation","a":"ap","k":["rev","re","revelation","apocalypse"],"c":[20,29,22,11,14,17,17,13,21,11,19,17,18,20,8,21,18,24,21,15,27,21]}];

function kjvNormalize(s) {
  return String(s || "").toLowerCase().replace(/\s+/g, " ").trim();
}

function kjvKeys(book) {
  var name = kjvNormalize(book.n).replace(/[^a-z0-9 ]/g, "");
  var keys = [name, String(book.a || "").toLowerCase()].concat(book.k || []);
  var compact = name.replace(/ /g, "");
  if (compact.length >= 3) keys.push(compact.slice(0, 3));
  if (compact.length >= 4) keys.push(compact.slice(0, 4));
  return keys;
}

function kjvBookMatch(q, books) {
  var best = null;
  for (var i = 0; i < books.length; i++) {
    var keys = kjvKeys(books[i]);
    for (var j = 0; j < keys.length; j++) {
      var k = keys[j];
      if (!k) continue;
      if (q === k || q.indexOf(k + " ") === 0 || q.indexOf(k + ":") === 0) {
        if (!best || k.length > best.key.length) best = { book: books[i], key: k };
      }
    }
  }
  return best;
}

function kjvRefsFor(book, rest, out) {
  var chapters = book.c;
  var m = rest.match(/^(\d{1,3})(?::(\d{1,3}))?$/);
  if (!m) return false;
  var ch = parseInt(m[1], 10);
  if (!ch || ch > chapters.length) return false;
  var verseCount = chapters[ch - 1];
  if (m[2] !== undefined) {
    var typed = String(parseInt(m[2], 10));
    var v = parseInt(typed, 10);
    if (v >= 1 && v <= verseCount) out.push(book.n + " " + ch + ":" + v);
    for (var i = 1; i <= verseCount && out.length < 10; i++) {
      if (i !== v && String(i).indexOf(typed) === 0) out.push(book.n + " " + ch + ":" + i);
    }
    if (v > 1 && out.length < 10) out.push(book.n + " " + ch + ":" + (v - 1));
    if (v < verseCount && out.length < 10) out.push(book.n + " " + ch + ":" + (v + 1));
  } else {
    out.push(book.n + " " + ch);
    out.push(book.n + " " + ch + ":1");
    if (ch < chapters.length) out.push(book.n + " " + (ch + 1));
  }
  return true;
}

function kjvLocalSuggest(q) {
  var out = [];
  var match = kjvBookMatch(q, KJV_BOOKS);
  if (match) {
    var rest = q.slice(match.key.length).trim();
    if (rest && kjvRefsFor(match.book, rest, out)) return out.slice(0, 10);
    if (!rest) {
      out.push(match.book.n + " 1");
      return out;
    }
  }
  var scored = [];
  for (var i = 0; i < KJV_BOOKS.length; i++) {
    var book = KJV_BOOKS[i];
    var keys = kjvKeys(book);
    var score = -1;
    for (var j = 0; j < keys.length; j++) {
      var key = keys[j];
      if (!key) continue;
      if (key.indexOf(q) === 0) score = Math.max(score, 100 - key.length);
      else if (key.indexOf(q) > 0) score = Math.max(score, 50 - key.length);
    }
    if (score > -1) scored.push([score, book.n]);
  }
  scored.sort(function (a, b) { return b[0] - a[0]; });
  for (var s = 0; s < scored.length && out.length < 10; s++) out.push(scored[s][1] + " 1");
  return out;
}

function kjvEsc(s) {
  return String(s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
}

function kjvText(html) {
  var t = String(html || "").replace(/<[^>]*>/g, " ");
  var ta = document.createElement("textarea");
  ta.innerHTML = t;
  return String(ta.value || "").replace(/\s+/g, " ").trim();
}

function kjvPassageSuggest(html) {
  var out = [];
  var re = /<li class="row bible-item"[^>]*data-osis="([^"]+)"[^>]*>([\s\S]*?)<\/li>/g;
  var m;
  while ((m = re.exec(html)) && out.length < 8) {
    var body = m[2];
    var tm = body.match(/<a class="bible-item-title"[^>]*>([\s\S]*?)<\/a>/);
    if (!tm) continue;
    var xm = body.match(/<div class="bible-item-text[^"]*">([\s\S]*?)<div class="bible-item-extras"/);
    var title = kjvText(tm[1]);
    var text = xm ? kjvText(xm[1]) : "";
    if (!title) continue;
    if (text.length > 150) text = text.slice(0, 147) + "...";
    var url = "https://www.biblegateway.com/passage/?search=" + encodeURIComponent(title) + "&version=KJV";
    out.push({
      html: '<div class="title">' + kjvEsc(title) + '</div><div class="url">' + kjvEsc(text) + "</div>",
      props: { url: url, title: title }
    });
  }
  return out;
}

function kjvSuggest(response, request) {
  var q = kjvNormalize(request.query).replace(/\s*:\s*/g, ":");
  if (!q) return [];
  var local = kjvLocalSuggest(q);
  if (local.length) return local;
  return kjvPassageSuggest((response && response.text) || "");
}

api.addSearchAlias(
  "kjv",
  "KJV Bible",
  "https://www.biblegateway.com/passage/?search={0}&version=KJV",
  "s",
  "https://www.biblegateway.com/quicksearch/?quicksearch=",
  kjvSuggest,
  "o",
  { skipMaps: true }
);

api.mapkey("ob", "KJV Bible lookup", function () {
  api.Front.openOmnibar({ type: "SearchEngine", extra: "kjv" });
});
