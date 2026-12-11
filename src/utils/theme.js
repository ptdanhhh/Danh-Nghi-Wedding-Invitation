/**
 * Applies theme colours + fonts from the config as CSS variables,
 * and injects the Google Fonts stylesheet.
 */
const hexToRgb = (hex) => {
  const h = hex.replace('#', '')
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  const n = parseInt(full, 16)
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`
}

const VAR_MAP = {
  wine: '--c-wine',
  wineDeep: '--c-wine-deep',
  wineLight: '--c-wine-light',
  gold: '--c-gold',
  goldLight: '--c-gold-light',
  ivory: '--c-ivory',
  ivoryDeep: '--c-ivory-deep',
  ink: '--c-ink',
  wax: '--c-wax',
}

export function applyTheme(theme) {
  const root = document.documentElement
  Object.entries(VAR_MAP).forEach(([key, cssVar]) => {
    if (theme.colors[key]) root.style.setProperty(cssVar, hexToRgb(theme.colors[key]))
  })
  root.style.setProperty('--f-script', `'${theme.fonts.script}'`)
  root.style.setProperty('--f-serif', `'${theme.fonts.serif}'`)

  if (theme.fonts.googleFontsUrl && !document.getElementById('theme-fonts')) {
    const link = document.createElement('link')
    link.id = 'theme-fonts'
    link.rel = 'stylesheet'
    link.href = theme.fonts.googleFontsUrl
    document.head.appendChild(link)
  }
}
