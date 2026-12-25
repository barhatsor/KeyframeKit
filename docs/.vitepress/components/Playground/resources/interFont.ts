
// import font as base64 URL
// https://vite.dev/config/build-options#build-assetsinlinelimit
import interFontURL from './Inter-Semibold.woff2?inline'

const interFontDecStr = `
@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 600;
  font-display: swap;
  src: url(${interFontURL}) format('woff2');
}
`

export const interFontDec = 'data:text/css;base64,' + btoa(interFontDecStr)
