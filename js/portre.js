// Sonuç kartlarındaki insan portreleri (SVG). Saç rengi ve aksesuar spermden
// gelir; tepedeki bukle kuyruktan hatıradır. Şapka ve eldeki eşya meslekten.
(function (root) {
  const SP = (root.SP = root.SP || {});
  const INK = '#3b0a1c';
  const S = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;

  // {S} standart kontur; ardından stroke-width gelirse o kalınlık geçerli olur
  const ink = (svg) => svg.replace(/\{S\}(?: stroke-width="([\d.]+)")?/g, (_, w) => (w ? S.replace('stroke-width="4"', `stroke-width="${w}"`) : S));

  // Kafa merkezi (120,112), yarıçap ~46x52
  const HATS = {
    yok: () => '',
    astronot: () => `<circle cx="120" cy="108" r="68" fill="#d8f1ff" fill-opacity=".2" ${S}/><path d="M74 82a52 52 0 0 1 26-26" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><rect x="60" y="164" width="120" height="16" rx="8" fill="#f4f4f4" ${S}/>`,
    mezuniyet: () => `<path d="M82 72v14c20 12 56 12 76 0V72z" fill="#2a2140" ${S}/><path d="M120 38l66 27-66 27-66-27z" fill="#3b2f5a" ${S}/><path d="M120 65l48 8v26" fill="none" stroke="#ffc93c" stroke-width="5" stroke-linecap="round"/><circle cx="168" cy="102" r="6" fill="#ffc93c" ${S}/>`,
    asci: () => `<path d="M80 80c-26-6-24-44 6-42 8-24 58-24 68 0 30-2 32 36 6 42z" fill="#fff" ${S}/><path d="M80 78h80v16c-24 8-56 8-80 0z" fill="#f1ece4" ${S}/>`,
    bere: () => `<path d="M66 82c-6-36 84-56 112-16 10 16-2 22-14 20-34-10-64-8-98-4z" fill="#c22a3f" ${S}/><path d="M118 42l4-14" ${S} fill="none"/>`,
    kasket: () => `<path d="M72 84c-4-44 96-46 98 0z" fill="#7a6a58" ${S}/><path d="M66 86c28-14 70-14 112 2 8 6 0 12-10 9-32-8-64-8-96-2-10 1-14-6-6-9z" fill="#5f5142" ${S}/>`,
    fotr: () => `<path d="M82 76c0-40 18-44 38-34 20-10 38-6 38 34z" fill="#4a4e69" ${S}/><path d="M82 68h76v11H82z" fill="#ffc93c"/><path d="M52 80c42 14 94 14 136 0 6 12-28 20-68 20S46 92 52 80z" fill="#3c4059" ${S}/>`,
    kep: () => `<path d="M74 84c-2-46 92-48 92 0z" fill="#12b5a6" ${S}/><path d="M118 84c30-6 62-2 76 8 4 6-6 8-16 7-20-4-40-5-60-4z" fill="#0c8c81" ${S}/>`,
    bone: () => `<path d="M72 92c-4-60 100-60 96 0-32-10-64-10-96 0z" fill="#2f7de1" ${S}/><path d="M100 54c-6 10-8 20-8 32M140 54c6 10 8 20 8 32" stroke="#fff" stroke-width="5" fill="none"/><path d="M80 98c10-8 26-8 34 2l12 0c8-10 24-10 34-2" fill="none" ${S}/>`,
    bant: () => `<path d="M73 92c28-14 66-14 94 0v-15c-28-14-66-14-94 0z" fill="#e0322d" ${S}/><path d="M80 82c24-10 56-10 80 0" stroke="#fff" stroke-width="4" fill="none"/>`,
    kulaklik: () => `<path d="M68 112c-6-82 110-82 104 0" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M68 112c-6-82 110-82 104 0" fill="none" stroke="#8a4be0" stroke-width="7" stroke-linecap="round"/><rect x="56" y="98" width="21" height="38" rx="10" fill="#8a4be0" ${S}/><rect x="163" y="98" width="21" height="38" rx="10" fill="#8a4be0" ${S}/>`,
    gozlukust: () => `<circle cx="101" cy="72" r="15" fill="#d8f1ff" ${S}/><circle cx="139" cy="72" r="15" fill="#d8f1ff" ${S}/><path d="M116 72h8M86 74l-12 8M154 74l12 8" ${S} fill="none"/>`,
    uyku: () => `<path d="M74 88c4-52 70-60 92-34 18 10 34 28 26 52-12-16-22-20-28-22-28-8-62-6-90 4z" fill="#5b7bd5" ${S}/><circle cx="192" cy="110" r="10" fill="#fff" ${S}/><path d="M70 92c30-14 68-14 98-4v-12c-30-10-68-8-98 4z" fill="#fff" ${S}/>`,
  };

  Object.assign(HATS, {
    huni: () => `<path d="M122 14c6-6 14 0 12 8l24 56c-22 9-54 9-76 0l34-56c0-4 2-6 6-8z" fill="#c9c6d6" ${S}/><path d="M72 80c26 16 70 16 96 0 6 12-20 22-48 22s-54-10-48-22z" fill="#a9a5bd" ${S}/><path d="M104 60c10 4 22 4 32 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    bigudi: () => `<path d="M70 96c-6-58 106-60 100 0-30-14-70-14-100 0z" fill="#ffd9ec" ${S}/>${[[78, 74, -24], [102, 54, -8], [138, 54, 8], [162, 74, 24]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-15" y="-10" width="30" height="20" rx="9" fill="#ff7ab8" ${S}/><path d="M-7-9v18M0-10v20M7-9v18" stroke="${INK}" stroke-width="2"/></g>`).join('')}`,
    viking: () => `<path d="M76 76c-22-2-34-20-30-44 8 14 20 20 36 24zM164 76c22-2 34-20 30-44-8 14-20 20-36 24z" fill="#fff6ea" ${S}/><path d="M72 88c-2-56 98-56 96 0z" fill="#9aa3b5" ${S}/><path d="M68 82h104v13H68zM113 46h14v38h-14z" fill="#ffc93c" ${S}/>`,
    pervane: () => `<path d="M74 84c-2-46 92-48 92 0z" fill="#ff5a5f" ${S}/><path d="M98 84c0-26 8-34 22-34s22 8 22 34z" fill="#ffc93c" ${S}/><path d="M68 82h104v11H68z" fill="#2f7de1" ${S}/><path d="M120 48V34" ${S}/><path d="M120 32c-10-14-44-12-46-2 2 8 36 8 46 2zM120 32c10 12 44 12 46 2-2-10-36-14-46-2z" fill="#fff6ea" ${S}/>`,
    hale: () => `<ellipse cx="120" cy="36" rx="44" ry="12" fill="none" stroke="${INK}" stroke-width="15"/><ellipse cx="120" cy="36" rx="44" ry="12" fill="none" stroke="#ffe27a" stroke-width="8"/>`,
    kovboy: () => `<path d="M80 78c0-46 20-44 40-32 20-12 40-14 40 32z" fill="#b5763a" ${S}/><path d="M80 68h80v11H80z" fill="#5a2f18"/><path d="M36 66c8 18 40 14 84 14s76 4 84-14c10 24-30 38-84 38S26 90 36 66z" fill="#a2652c" ${S}/>`,
  });

  // Eldeki eşya, sağ altta (190,205) çevresinde
  const HANDS = {
    cay: '<path d="M176 172h32c0 14-7 14-7 23s7 9 7 23h-32c0-14 7-14 7-23s-7-9-7-23z" fill="#c8401c" {S}/><path d="M168 222h48" {S}/><path d="M184 162c-4-7 4-9 0-16M200 162c-4-7 4-9 0-16" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>',
    tup: '<path d="M182 160h20v24l18 36c4 8 0 12-8 12h-40c-8 0-12-4-8-12l18-36z" fill="#e8fbff" {S}/><path d="M173 208h38l7 15c2 5 0 8-6 8h-40c-6 0-8-3-6-8z" fill="#5fd35a"/><circle cx="188" cy="214" r="4" fill="#fff"/>',
    satranc: '<path d="M178 226h36l-5-13c4-20-2-34-10-46l-9-6-2 9c-12 7-17 19-13 24l13-3c0 12-10 20-10 35z" fill="#fff" {S}/><circle cx="193" cy="183" r="3" fill="#3b0a1c"/><path d="M170 232h52" {S}/>',
    ampul: '<circle cx="194" cy="184" r="24" fill="#ffe27a" {S}/><path d="M185 208h18v17h-18z" fill="#b9b9c4" {S}/><path d="M187 190l7-9 7 9" fill="none" {S}/><path d="M156 176l-10-3M232 176l10-3M194 150v-10" stroke="#ffc93c" stroke-width="5" stroke-linecap="round"/>',
    kitap: '<path d="M194 180c-14-9-30-9-40-5v46c12-3 28-2 40 6 12-8 28-9 40-6v-46c-12-4-28-4-40 5z" fill="#fff" {S}/><path d="M194 180v46" {S}/><path d="M163 190l20 4M163 202l20 4M225 190l-20 4M225 202l-20 4" stroke="#2f7de1" stroke-width="3"/>',
    kalem: '<path d="M170 224l6-20 42-46 16 14-42 46z" fill="#ffc93c" {S}/><path d="M170 224l6-20 15 14z" fill="#f6d9b4" {S}/><path d="M210 167l16 14" {S}/>',
    madalya: '<path d="M178 156l16 30 16-30h14l-20 38h-20l-20-38z" fill="#e0322d" {S}/><circle cx="194" cy="208" r="22" fill="#ffc93c" {S}/><path d="M194 195l4 9 10 1-7 7 2 9-9-5-9 5 2-9-7-7 10-1z" fill="#a8641a"/>',
    top: '<circle cx="194" cy="204" r="27" fill="#fff" {S}/><path d="M194 191l12 9-5 14h-14l-5-14z" fill="#3b0a1c"/><path d="M194 191v-13M206 200l13-5M201 214l8 12M187 214l-8 12M182 200l-13-5" {S}/>',
    halter: '<path d="M160 206h68" {S} stroke-width="9"/><rect x="146" y="184" width="16" height="44" rx="5" fill="#d92b2b" {S}/><rect x="226" y="184" width="16" height="44" rx="5" fill="#d92b2b" {S}/>',
    kronometre: '<circle cx="194" cy="202" r="26" fill="#fff" {S}/><rect x="188" y="164" width="12" height="11" rx="3" fill="#d92b2b" {S}/><path d="M194 202v-15M194 202l10 6" {S}/>',
    koli: '<path d="M158 180h72v48h-72z" fill="#d9a566" {S}/><path d="M158 180l10-14h52l10 14" fill="#e9bd85" {S}/><path d="M194 166v30" stroke="#a8641a" stroke-width="9"/><path d="M167 214h16" {S}/>',
    klaket: '<rect x="156" y="190" width="76" height="42" rx="4" fill="#2b2340" {S}/><path d="M156 188l72-20 4 14-74 18z" fill="#fff" {S}/><path d="M172 184l8 11M190 179l8 11M208 174l8 11" stroke="#2b2340" stroke-width="8"/><path d="M166 208h34M166 220h24" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
    gitar: '<path d="M196 186l30-46" {S} stroke-width="10"/><path d="M222 136l12 8" {S} stroke-width="12"/><path d="M178 178c12-6 24 2 24 14 12 2 16 18 6 30-12 14-38 16-48 0-8-14 2-24 8-28 0-8 4-14 10-16z" fill="#e8622c" {S}/><circle cx="186" cy="206" r="8" fill="#3b0a1c"/>',
    mikrofon: '<path d="M186 194l16 0-3 40h-10z" fill="#3a3350" {S}/><circle cx="194" cy="178" r="19" fill="#c9c6d6" {S}/><path d="M180 172h28M180 183h28M190 161v34M199 161v34" stroke="#3b0a1c" stroke-width="2"/>',
    palet: '<path d="M194 172c28 0 42 16 40 32-2 12-16 8-22 12-6 6 4 14-8 17-28 5-50-12-50-31 0-18 18-30 40-30z" fill="#e9bd85" {S}/><circle cx="178" cy="192" r="7" fill="#d92b2b"/><circle cx="198" cy="186" r="7" fill="#2f7de1"/><circle cx="217" cy="196" r="7" fill="#ffc93c"/><circle cx="176" cy="211" r="7" fill="#0f9a6a"/>',
    comlek: '<path d="M176 172c10 5 28 3 36-3l-1 13c16 10 22 32 6 49-14 5-34 4-46-1-15-18-6-39 7-46z" fill="#c8693a" {S}/><path d="M164 205c18 8 42 7 60-2" stroke="#fff6ea" stroke-width="5" fill="none"/>',
    baklava: '<path d="M152 212l42-22 42 22-42 20z" fill="#d9912e" {S}/><path d="M152 212v9l42 20 42-20v-9l-42 20z" fill="#a8641a" {S}/><path d="M194 190l0 42M173 201l42 21M215 201l-42 21" stroke="#7a3d10" stroke-width="3"/><circle cx="194" cy="211" r="6" fill="#7fae14"/>',
    telefon: '<rect x="174" y="158" width="42" height="74" rx="9" fill="#2b2340" {S}/><rect x="180" y="168" width="30" height="50" fill="#8ff3ff"/><path d="M186 206l7-10 6 6 8-14" stroke="#0f9a6a" stroke-width="4" fill="none"/>',
    makas: '<path d="M176 160l28 50M212 160l-28 50" {S} stroke-width="9"/><path d="M176 160l28 50M212 160l-28 50" stroke="#d6d6e0" stroke-width="4"/><circle cx="178" cy="218" r="11" fill="none" stroke="#d92b2b" stroke-width="7"/><circle cx="210" cy="218" r="11" fill="none" stroke="#d92b2b" stroke-width="7"/>',
    anahtar: '<circle cx="180" cy="184" r="18" fill="#ffc93c" {S}/><circle cx="180" cy="184" r="6" fill="#3b0a1c"/><path d="M192 197l28 30M208 214l9-8M216 222l8-8" {S} stroke-width="8"/>',
    daktilo: '<rect x="168" y="162" width="52" height="24" fill="#fff" {S}/><path d="M156 186h76l6 44h-88z" fill="#3f8f8a" {S}/><path d="M166 202h56M166 214h56" stroke="#fff6ea" stroke-width="6" stroke-dasharray="6 5"/>',
    direksiyon: '<circle cx="194" cy="202" r="29" fill="none" stroke="#3b0a1c" stroke-width="13"/><circle cx="194" cy="202" r="29" fill="none" stroke="#6b5a4a" stroke-width="6"/><path d="M194 202v27M194 202l-26-9M194 202l26-9" {S} stroke-width="8"/><circle cx="194" cy="202" r="9" fill="#ffc93c" {S}/>',
    damga: '<path d="M184 162h20c4 14-4 18-2 32h-16c2-14-6-18-2-32z" fill="#a8641a" {S}/><rect x="168" y="194" width="52" height="18" rx="4" fill="#c8693a" {S}/><path d="M164 226h60" stroke="#d92b2b" stroke-width="7"/>',
    tava: '<path d="M214 196l26-26" {S} stroke-width="10"/><ellipse cx="186" cy="206" rx="36" ry="20" fill="#4a4456" {S}/><ellipse cx="186" cy="203" rx="22" ry="11" fill="#fff"/><circle cx="188" cy="202" r="7" fill="#ffb300"/>',
    doner: '<path d="M194 148v90" {S} stroke-width="6"/><path d="M166 164c18-8 40-8 56 0l-14 58c-8 6-20 6-28 0z" fill="#b5602c" {S}/><path d="M170 178c16 7 34 7 48 0M174 194c13 6 28 6 40 0M178 209c10 5 22 5 32 0" stroke="#e9a05c" stroke-width="5" fill="none"/>',
    kasik: '<path d="M194 184l0 50" {S} stroke-width="10"/><path d="M194 184l0 50" stroke="#d6d6e0" stroke-width="4"/><ellipse cx="194" cy="168" rx="14" ry="19" fill="#e6e6ee" {S}/>',
    kepce: '<path d="M214 146l-10 56" {S} stroke-width="9"/><path d="M162 198h48c2 20-10 32-25 32s-25-12-23-32z" fill="#c9c6d6" {S}/><path d="M166 200h40" stroke="#c8401c" stroke-width="7"/>',
    simit: '<circle cx="194" cy="202" r="22" fill="none" stroke="#3b0a1c" stroke-width="22"/><circle cx="194" cy="202" r="22" fill="none" stroke="#b8691f" stroke-width="14"/><circle cx="194" cy="202" r="22" fill="none" stroke="#ffe9c0" stroke-width="4" stroke-dasharray="3 8"/>',
    kelepce: '<circle cx="174" cy="196" r="17" fill="none" stroke="#3b0a1c" stroke-width="13"/><circle cx="174" cy="196" r="17" fill="none" stroke="#c9c6d6" stroke-width="6"/><circle cx="216" cy="212" r="17" fill="none" stroke="#3b0a1c" stroke-width="13"/><circle cx="216" cy="212" r="17" fill="none" stroke="#c9c6d6" stroke-width="6"/><path d="M189 203l12 3" {S} stroke-width="9"/>',
    fatura: '<path d="M166 156h52v76l-9-7-8 7-9-7-9 7-8-7-9 7z" fill="#fff" {S}/><path d="M176 172h32M176 184h32M176 196h20" stroke="#3b0a1c" stroke-width="4" stroke-linecap="round"/><path d="M188 212l20-9" stroke="#d92b2b" stroke-width="6" stroke-linecap="round"/>',
    kurek: '<path d="M220 148l-30 52" {S} stroke-width="10"/><path d="M220 148l-30 52" stroke="#a8641a" stroke-width="4"/><path d="M210 142l20 12" {S} stroke-width="9"/><path d="M178 190l24 14-10 22c-12 8-30-2-28-16z" fill="#c9c6d6" {S}/>',
    balon: '<path d="M196 200c-6 12 8 16 0 32" fill="none" {S}/><path d="M196 146c18 0 27 14 27 28 0 16-15 26-27 26s-27-10-27-26c0-14 9-28 27-28z" fill="#ff5a5f" {S}/><path d="M190 200h12l-6-8z" fill="#ff5a5f" {S}/><path d="M184 160c-4 4-5 8-5 12" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>',
    yastik: '<path d="M156 184c12 5 64 5 76 0 6 10 6 34 0 44-12-5-64-5-76 0-6-10-6-34 0-44z" fill="#fff" {S}/><path d="M172 200l12 0-12 14h12M196 194l10 0-10 12h10" stroke="#5b7bd5" stroke-width="4" fill="none"/>',
    kumanda: '<g transform="rotate(12 194 194)"><rect x="176" y="148" width="36" height="88" rx="10" fill="#3a3350" {S}/><circle cx="194" cy="163" r="6" fill="#e0322d"/><path d="M185 180h0M194 180h0M203 180h0M185 193h0M194 193h0M203 193h0M185 206h0M194 206h0M203 206h0" stroke="#fff6ea" stroke-width="7" stroke-linecap="round"/><path d="M186 221h16" stroke="#8ff3ff" stroke-width="6" stroke-linecap="round"/></g>',
    terlik: '<g transform="rotate(24 194 196)"><path d="M178 160c6-14 28-14 34 0 5 14-2 22 0 38 3 24-6 36-18 36s-20-12-17-36c2-16-4-24 1-38z" fill="#e8b27a" {S}/><path d="M174 170c12-14 30-14 42 0l0 20c-14-10-28-10-42 0z" fill="#e0322d" {S}/><circle cx="195" cy="170" r="6" fill="#fff" {S} stroke-width="3"/></g>',
    megafon: '<path d="M176 190l44-26c10 14 10 44 0 58l-44-20z" fill="#ffc93c" {S}/><path d="M160 188h16v16h-16c-8 0-8-16 0-16z" fill="#e0322d" {S}/><path d="M178 206l6 24h12l-6-20" fill="#e0322d" {S}/><ellipse cx="221" cy="193" rx="7" ry="29" fill="#fff6ea" {S}/>',
    damacana: '<path d="M184 150h20v12c14 4 20 10 20 20v42c0 6-4 10-10 10h-40c-6 0-10-4-10-10v-42c0-10 6-16 20-20z" fill="#9fdcff" {S}/><rect x="181" y="144" width="26" height="11" rx="4" fill="#2f7de1" {S}/><path d="M165 192h58M165 206h58" {S} stroke-width="3"/><path d="M174 180v10M174 214v10" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
    tursu: '<rect x="166" y="168" width="56" height="64" rx="12" fill="#e9f6c4" {S}/><path d="M172 184h44v34c0 6-3 8-8 8h-28c-5 0-8-2-8-8z" fill="#cfe58a"/><path d="M182 194v24M195 190v30M208 196v22" stroke="#5c8a1a" stroke-width="10" stroke-linecap="round"/><circle cx="188" cy="188" r="4" fill="#e0322d"/><rect x="170" y="154" width="48" height="15" rx="4" fill="#e0322d" {S}/>',
    dondurma: '<path d="M176 192h36l-18 46z" fill="#e0a35a" {S}/><path d="M183 208l16-15M190 224l18-26M205 209l-16-16" stroke="#a8641a" stroke-width="3"/><circle cx="183" cy="182" r="14" fill="#ffb4d8" {S}/><circle cx="206" cy="182" r="14" fill="#b9f0c8" {S}/><circle cx="194" cy="163" r="14" fill="#fff6d8" {S}/><circle cx="196" cy="147" r="5" fill="#e0322d" {S} stroke-width="3"/>',
    cicek: '<path d="M194 200v36M194 222c-10-2-14-8-16-14M194 226c10-2 14-8 16-14" fill="none" stroke="#2f8a4a" stroke-width="6" stroke-linecap="round"/><g fill="#ff7ab8" {S}><circle cx="194" cy="162" r="12"/><circle cx="212" cy="175" r="12"/><circle cx="205" cy="196" r="12"/><circle cx="183" cy="196" r="12"/><circle cx="176" cy="175" r="12"/></g><circle cx="194" cy="181" r="11" fill="#ffc93c" {S}/>',
    kedi: '<path d="M170 236c-6-22 4-34 24-34s30 12 24 34z" fill="#ff9d4a" {S}/><path d="M216 226c18 0 18-22 8-24" fill="none" {S} stroke-width="9"/><path d="M216 226c18 0 18-22 8-24" fill="none" stroke="#ff9d4a" stroke-width="4" stroke-linecap="round"/><path d="M170 166l6 12c10-6 26-6 36 0l6-12c6 14 4 40-24 40s-30-26-24-40z" fill="#ff9d4a" {S}/><path d="M180 184l10 3M208 184l-10 3" {S}/><circle cx="186" cy="190" r="3" fill="#3b0a1c"/><circle cx="202" cy="190" r="3" fill="#3b0a1c"/><path d="M188 199c4-4 8-4 12 0" fill="none" {S} stroke-width="3"/>',
  };

  SP.portrait = function (s) {
    const h = SP.hash(s.name.length * 7 + s.id.length, s.name.charCodeAt(0) || 1);
    const skin = ['#f8cfa8', '#eebb8c', '#dca170', '#c98a5a'][Math.floor(h * 4)], hair = SP.mix(s.color, '#20060f', 0.3);
    const field = s.kotu ? '#5b6478' : ['#0c7f75', '#d62f50', '#8a2f55', '#a8431f'][s.place], cloth = ['#d8fbf4', '#fff6ea', '#ffd9cf', '#ffc93c'][s.place];
    const long = s.chrom === 'X', bald = ['bone', 'astronot', 'asci', 'kasket', 'fotr', 'kep', 'bere', 'uyku', 'mezuniyet', 'huni', 'bigudi', 'kovboy'].includes(s.hat) || (s.hat === 'yok' && ['kep', 'asci', 'viking', 'pervane', 'fanus', 'huni', 'kovboy', 'takke'].includes(s.acc));
    const curl = 'M118 66c-22-22 8-46 18-24 5 13-13 16-12 4';
    const back = long ? `<path d="M68 104c-6-66 110-66 104 0 2 30 10 54 14 66-40 12-92 12-132 0 4-12 12-36 14-66z" fill="${hair}" ${S}/>` : '';
    const front = long ? `<path d="M73 104c-2-52 96-54 94 0-10-20-30-28-44-30-16 12-34 18-50 30z" fill="${hair}" ${S}/>`
      : `<path d="M72 100c-8-54 104-56 96 0-4-12-8-18-14-22-24 6-48 4-66-2-8 6-12 12-16 24z" fill="${hair}" ${S}/>`;
    const glasses = s.acc === 'gozluk' ? `<rect x="82" y="100" width="32" height="24" rx="10" fill="#1d1420" ${S}/><rect x="126" y="100" width="32" height="24" rx="10" fill="#1d1420" ${S}/><path d="M114 108h12" ${S}/><path d="M89 107l8 0M133 107l8 0" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` : '';
    const eyes = glasses || `<ellipse cx="102" cy="112" rx="5.500" ry="7.500" fill="${INK}"/><ellipse cx="138" cy="112" rx="5.500" ry="7.500" fill="${INK}"/><circle cx="104" cy="109" r="2" fill="#fff"/><circle cx="140" cy="109" r="2" fill="#fff"/><path d="${s.kotu ? 'M92 99c5-1 12-5 17-9M131 90c5 4 12 8 17 9' : 'M92 98c6-5 13-5 18-1M130 97c5-4 12-4 18 1'}" fill="none" ${S}/>`;
    const mouth = s.kotu ? `<path d="M105 147c7-10 23-10 30 0" fill="none" ${S}/><path d="M149 121c5 7 7 11 3 15-3 3-8 2-9-2-1-4 3-8 6-13z" fill="#8fdcff" ${S}/>` : `<path d="M104 138c8 10 24 10 32 0z" fill="#fff" ${S}/>`;
    const neck = s.acc === 'papyon' ? `<path d="M120 184l-22-12v24zM120 184l22-12v24z" fill="${s.color}" ${S}/><circle cx="120" cy="184" r="5" fill="#fff" ${S}/>`
      : s.acc === 'bandana' ? `<path d="M94 172c16 12 36 12 52 0l-26 32z" fill="${s.color}" ${S}/>` : '';
    const own = { tac: `<path d="M88 66l-8-34 22 16 18-24 18 24 22-16-8 34z" fill="#ffc93c" ${S}/>`, kulaklik: HATS.kulaklik(), kep: HATS.kep(), asci: HATS.asci(), fanus: HATS.astronot(), viking: HATS.viking(), pervane: HATS.pervane(), hale: HATS.hale(), huni: HATS.huni(), kovboy: HATS.kovboy(), takke: HATS.uyku(), gul: `<path d="M150 84c-16 2-24-6-26-14 12-4 24 2 26 14zM182 86c14 6 16 16 14 24-12-2-18-12-14-24z" fill="#4fae5c" ${S}/><circle cx="166" cy="74" r="21" fill="#e01648" ${S}/><path d="M166 74c4-4 9 1 5 6-6 6-16 0-14-9 3-11 19-11 23 0 3 12-6 20-15 19" fill="none" stroke="#8f0828" stroke-width="4" stroke-linecap="round"/>` }[s.acc] || '';
    const hat = s.hat !== 'yok' ? HATS[s.hat]() : own;
    return `<svg viewBox="0 0 240 240" role="img" aria-label="${SP.esc(s.name)}, ${SP.esc(s.title)}">
      <rect width="240" height="240" fill="${field}"/><circle cx="120" cy="118" r="98" fill="#fff" fill-opacity=".14"/>
      ${back}<path d="M34 244c2-46 38-62 86-62s84 16 86 62z" fill="${cloth}" ${S}/><path d="M102 150h36v32c-8 12-28 12-36 0z" fill="${skin}" ${S}/>${neck}
      <circle cx="73" cy="114" r="10" fill="${skin}" ${S}/><circle cx="167" cy="114" r="10" fill="${skin}" ${S}/>
      <path d="M74 104c0-34 20-48 46-48s46 14 46 48c0 36-20 60-46 60s-46-24-46-60z" fill="${skin}" ${S}/>
      ${s.hat === 'bone' ? '' : front}${bald ? '' : `<path d="${curl}" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="${curl}" fill="none" stroke="${s.color}" stroke-width="6" stroke-linecap="round"/>`}
      ${eyes}<path d="M120 116c-4 8-6 12 2 13" fill="none" ${S}/>${mouth}<circle cx="90" cy="130" r="7" fill="#ff5a5f" fill-opacity=".35"/><circle cx="150" cy="130" r="7" fill="#ff5a5f" fill-opacity=".35"/>
      ${hat}${ink(HANDS[s.hand])}</svg>`;
  };
  SP._portrait = { HATS, HANDS };
})(typeof globalThis !== 'undefined' ? globalThis : window);
