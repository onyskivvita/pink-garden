// Three backdrops, one per stage of the context window: garden, dusk, storm.
// Every string is built once, when the module loads.

type GardenInk = { bg: string; pt: string; ct: string; lv: string; wg: string; wg2: string; bd: string; op: number }

const FLOWER = `<g id="fl"><circle class="pt" cx="0" cy="-5" r="4.2"/><circle class="pt" cx="4.8" cy="-1.5" r="4.2"/><circle class="pt" cx="3" cy="4.1" r="4.2"/><circle class="pt" cx="-3" cy="4.1" r="4.2"/><circle class="pt" cx="-4.8" cy="-1.5" r="4.2"/><circle class="ct" r="2.4"/></g>`
const LEAF = `<path id="lf" class="lv" d="M0 0C6 -6 14 -6 18 0C14 6 6 6 0 0Z"/>`
const FLY = `<g id="bf"><path class="wg" d="M0 0C-4 -12 -16 -14 -15 -4C-14 2 -6 2 0 0Z"/><path class="wg2" d="M0 0C-3 5 -11 11 -11 5C-11 1 -5 0 0 0Z"/><path class="wg" d="M0 0C4 -12 16 -14 15 -4C14 2 6 2 0 0Z"/><path class="wg2" d="M0 0C3 5 11 11 11 5C11 1 5 0 0 0Z"/><rect class="bd" x="-1" y="-7" width="2" height="13" rx="1"/></g>`

const ink = (k: GardenInk) =>
  `.bg { fill: ${k.bg}; } .pt { fill: ${k.pt}; } .ct { fill: ${k.ct}; } .lv { fill: ${k.lv}; } .st { stroke: ${k.lv}; } .wg { fill: ${k.wg}; } .wg2 { fill: ${k.wg2}; } .bd { fill: ${k.bd}; } .deco { opacity: ${k.op}; }`

const CORNERS = `<svg x="0" y="0" width="100%" height="100%" viewBox="0 0 320 240" preserveAspectRatio="xMinYMin meet">
<g class="deco">
<path class="st" d="M10 70C30 60 46 46 60 26"/>
<use href="#lf" transform="translate(28 58) rotate(-40) scale(0.8)"/>
<use href="#lf" transform="translate(44 44) rotate(-120) scale(0.7)"/>
<use href="#fl" transform="translate(60 24) scale(1.1)"/>
<use href="#fl" transform="translate(22 34) scale(0.7)"/>
<use href="#fl" transform="translate(84 16) scale(0.55)"/>
<g class="drift"><g transform="translate(120 46) rotate(-14) scale(0.9)"><g class="flap"><use href="#bf"/></g></g></g>
</g>
</svg>
<svg x="0" y="0" width="100%" height="100%" viewBox="0 0 320 240" preserveAspectRatio="xMaxYMin meet">
<g class="deco">
<path class="st" d="M310 90C290 76 276 56 270 30"/>
<use href="#lf" transform="translate(286 70) rotate(-150) scale(0.75)"/>
<use href="#fl" transform="translate(270 28) scale(1)"/>
<use href="#fl" transform="translate(300 46) scale(0.65)"/>
<use href="#fl" transform="translate(246 14) scale(0.5)"/>
</g>
</svg>
<svg x="0" y="0" width="100%" height="100%" viewBox="0 0 320 240" preserveAspectRatio="xMinYMax meet">
<g class="deco">
<path class="st" d="M8 236C18 222 22 210 24 196"/>
<use href="#lf" transform="translate(14 226) rotate(-70) scale(0.7)"/>
<use href="#fl" transform="translate(24 194) scale(0.8)"/>
<use href="#fl" transform="translate(44 222) scale(0.55)"/>
</g>
</svg>
<svg x="0" y="0" width="100%" height="100%" viewBox="0 0 320 240" preserveAspectRatio="xMaxYMax meet">
<g class="deco">
<g class="drift2"><g transform="translate(286 196) rotate(12) scale(0.75)"><g class="flap"><use href="#bf"/></g></g></g>
<use href="#fl" transform="translate(304 228) scale(0.55)"/>
</g>
</svg>`

const garden = (light: GardenInk, dark: GardenInk) => `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
<style>
.st { stroke-width: 1.6; fill: none; stroke-linecap: round; }
${ink(light)}
.flap { transform-box: fill-box; transform-origin: center; animation: flap 3.2s ease-in-out infinite; }
.drift { animation: drift 18s ease-in-out infinite; }
.drift2 { animation: drift 23s ease-in-out infinite reverse; }
@keyframes flap { 0%, 100% { transform: scaleX(1); } 50% { transform: scaleX(0.72); } }
@keyframes drift { 0%, 100% { transform: translate(0px, 0px); } 50% { transform: translate(14px, -10px); } }
@media (prefers-color-scheme: dark) { ${ink(dark)} }
</style>
<defs>${FLOWER}${LEAF}${FLY}</defs>
<rect class="bg" x="0" y="0" width="100%" height="100%"/>
${CORNERS}
</svg>`

/** Stage 1: as it started. */
export const GARDEN = garden(
  { bg: '#FFF5F7', pt: '#F2B8CA', ct: '#E7C77E', lv: '#9DB59A', wg: '#E59AB5', wg2: '#F2C4D3', bd: '#8FA88C', op: 0.55 },
  { bg: '#22141B', pt: '#7A4258', ct: '#9C8350', lv: '#5E7A5B', wg: '#8E4A66', wg2: '#6E3D52', bd: '#5E7A5B', op: 0.5 },
)

/** Stage 2: half full, the same garden toward evening. */
export const DUSK = garden(
  { bg: '#F5D3DF', pt: '#E39AB3', ct: '#D9B46A', lv: '#869F83', wg: '#D27D9C', wg2: '#E7AFC2', bd: '#7A9277', op: 0.5 },
  { bg: '#190E14', pt: '#6A3449', ct: '#85703F', lv: '#4C664A', wg: '#7A3D56', wg2: '#5C3143', bd: '#4C664A', op: 0.45 },
)

// Stage 3: rain, built once from a fixed seed so it is the same every load.
let seed = 7
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
const drops = (count: number, len: number) => {
  let d = ''
  for (let i = 0; i < count; i++) {
    const x = Math.round(rnd() * 1700)
    const y = Math.round(rnd() * 1000)
    d += `M${x} ${y}l-5 ${len}M${x} ${y - 1000}l-5 ${len}`
  }
  return d
}
const NEAR = drops(70, 26)
const FAR = drops(110, 16)

const BEETLE = `<g id="bt"><ellipse class="bb" cx="0" cy="0" rx="5" ry="6.5"/><circle class="bh" cx="0" cy="-7.5" r="2.6"/><path class="bl" d="M0 -6V6M-5 -2L-8 -4M5 -2L8 -4M-5 2L-8 3M5 2L8 3M-4.5 5L-7 8M4.5 5L7 8M-1 -9.5L-3 -12M1 -9.5L3 -12"/><circle class="bs" cx="-2.3" cy="-1" r="1.1"/><circle class="bs" cx="2.3" cy="2" r="1.1"/></g>`

export const STORM = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
<style>
.bg { fill: #42172B; }
.rn { stroke: #D79AB4; stroke-linecap: round; fill: none; }
.near { stroke-width: 1.4; opacity: 0.16; animation: fall 7s linear infinite; }
.far { stroke-width: 1; opacity: 0.09; animation: fall 11s linear infinite; }
.st { stroke: #4F6B4D; stroke-width: 1.6; fill: none; stroke-linecap: round; }
.lv { fill: #4F6B4D; }
.bb { fill: #8C3A5C; } .bh { fill: #2A0E19; } .bs { fill: #2A0E19; }
.bl { stroke: #2A0E19; stroke-width: 1; fill: none; stroke-linecap: round; }
.thread { stroke: #A8738A; stroke-width: 0.6; }
.deco { opacity: 0.7; }
.crawl { animation: crawl 26s ease-in-out infinite; }
.crawl2 { animation: crawl 34s ease-in-out infinite reverse; }
.dangle { animation: dangle 9s ease-in-out infinite; }
@keyframes fall { 0% { transform: translate(0px, 0px); } 100% { transform: translate(-30px, 1000px); } }
@keyframes crawl { 0%, 100% { transform: translate(0px, 0px); } 50% { transform: translate(10px, -6px); } }
@keyframes dangle { 0%, 100% { transform: translate(0px, 0px); } 50% { transform: translate(0px, 10px); } }
</style>
<defs>${LEAF.replace('class="lv"', 'class="lv"')}${BEETLE}</defs>
<rect class="bg" x="0" y="0" width="100%" height="100%"/>
<svg x="0" y="0" width="100%" height="100%" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<path class="rn far" d="${FAR}"/>
<path class="rn near" d="${NEAR}"/>
</svg>
<svg x="0" y="0" width="100%" height="100%" viewBox="0 0 320 240" preserveAspectRatio="xMinYMin meet">
<g class="deco">
<path class="st" d="M6 64C26 58 42 50 56 36"/>
<use href="#lf" transform="translate(30 56) rotate(20) scale(0.9)"/>
<use href="#lf" transform="translate(48 44) rotate(60) scale(0.8)"/>
<g class="crawl"><g transform="translate(40 62) rotate(70) scale(0.9)"><use href="#bt"/></g></g>
</g>
</svg>
<svg x="0" y="0" width="100%" height="100%" viewBox="0 0 320 240" preserveAspectRatio="xMaxYMin meet">
<g class="deco">
<g class="dangle"><path class="thread" d="M288 0V46"/><g transform="translate(288 52) scale(0.8)"><use href="#bt"/></g></g>
</g>
</svg>
<svg x="0" y="0" width="100%" height="100%" viewBox="0 0 320 240" preserveAspectRatio="xMinYMax meet">
<g class="deco">
<path class="st" d="M8 238C16 226 20 214 22 202"/>
<use href="#lf" transform="translate(14 228) rotate(-80) scale(0.7)"/>
<g class="crawl2"><g transform="translate(34 226) rotate(-30) scale(0.7)"><use href="#bt"/></g></g>
</g>
</svg>
<svg x="0" y="0" width="100%" height="100%" viewBox="0 0 320 240" preserveAspectRatio="xMaxYMax meet">
<g class="deco">
<g class="crawl"><g transform="translate(294 222) rotate(-100) scale(0.65)"><use href="#bt"/></g></g>
</g>
</svg>
</svg>`
