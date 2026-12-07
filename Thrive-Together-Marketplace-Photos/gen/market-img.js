// Simple flat illustrations for the sample marketplace listings (400x400 tiles).
const fs = require('fs');
const S = '#1b4f50', W = 10;
const items = {
  chair:  ['#e3efe9', `<path d="M150 130 h90 v90 h-90z M150 220 h120 v28 h-120z M160 248 v62 M260 248 v62 M150 130 v-10" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round" stroke-linejoin="round"/>`],
  mug:    ['#f6ead3', `<path d="M130 150 h130 v90 a40 40 0 0 1 -40 40 h-50 a40 40 0 0 1 -40 -40z M260 175 h22 a22 22 0 0 1 0 50 h-22 M160 120 q10 -20 0 -35 M200 120 q10 -20 0 -35" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round" stroke-linejoin="round"/>`],
  coat:   ['#e4e9f5', `<path d="M200 110 a14 14 0 1 1 14 14 M200 124 v14 L96 205 a12 12 0 0 0 7 22 h194 a12 12 0 0 0 7 -22 L200 138" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round" stroke-linejoin="round"/>`],
  books:  ['#f3e4e4', `<path d="M110 290 v-170 h60 v170z M170 290 v-140 h60 v140z M230 290 l30 -150 l58 12 l-30 148z M110 160 h60 M170 190 h60" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round" stroke-linejoin="round"/>`],
  plant:  ['#e6f2dd', `<path d="M150 230 h100 l-12 70 h-76z M200 230 v-80 M200 190 q-60 -10 -60 -70 q60 0 60 70 M200 170 q60 -10 60 -60 q-60 0 -60 60" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round" stroke-linejoin="round"/>`],
  bike:   ['#dff1f3', `<circle cx="120" cy="250" r="55" fill="none" stroke="${S}" stroke-width="${W}"/><circle cx="290" cy="250" r="55" fill="none" stroke="${S}" stroke-width="${W}"/><path d="M120 250 l60 -90 h80 l30 90 M180 160 l50 90 h-110 M170 140 h30 M255 160 l-10 -28 h30" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round" stroke-linejoin="round"/>`],
  blocks: ['#f7efd0', `<path d="M110 300 h90 v-90 h-90z M200 300 h90 v-90 h-90z M155 210 h90 v-90 h-90z" fill="none" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`],
  mat:    ['#ece4f4', `<path d="M110 190 h190 a50 50 0 0 1 0 100 h-190 a50 50 0 0 1 0 -100z M110 190 a50 50 0 0 0 0 100 M110 215 a25 25 0 0 0 0 50" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round" stroke-linejoin="round" transform="rotate(-18 200 240)"/>`]
};
for (const [k, [bg, art]] of Object.entries(items)) {
  fs.writeFileSync(`site/images/market/${k}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400"><rect width="400" height="400" fill="${bg}"/>${art}</svg>\n`);
}
console.log(Object.keys(items).join(','));
