import { colors } from './fifty-shades-of-cold.data.js'

export function generateClasses() {
  const head = document.head || document.getElementsByTagName('head')[0]
  const style = document.createElement('style')
  style.type = 'text/css'

  const rules = colors.map((c) => `.${c} { background: ${c}; }`).join('\n')

  style.appendChild(document.createTextNode(rules))
  head.appendChild(style)
}

export function generateColdShades() {
  const coldKeywords = ['aqua', 'blue', 'turquoise', 'green', 'cyan', 'navy', 'purple']
  const body = document.body

  colors.forEach((c) => {
    const lower = c.toLowerCase()
    const isCold = coldKeywords.some((kw) => lower.includes(kw))
    if (isCold) {
      const d = document.createElement('div')
      d.className = c
      d.textContent = c
      body.appendChild(d)
    }
  })
}

/**
 * When a shade (color name) is chosen (clicked), replace the classes
 * of all div elements with the chosen shade so every tile becomes that color.
 *
 * @param {string} shade - the color name clicked (textContent of the clicked div)
 */
export function choseShade(shade) {
  const chosen = (shade || '').toString().trim()
  if (!chosen) return

  const divs = Array.from(document.querySelectorAll('div'))
  divs.forEach((d) => {
    d.className = chosen
  })
}
