export function compose() {
  function onKeyDown(e) {
    const key = e.key
    if (key.length === 1 && key >= 'a' && key <= 'z') {
      const note = document.createElement('div')
      note.className = 'note'
      note.textContent = key

      const code = key.charCodeAt(0) 
      const hue = (code * 37) % 360 
      note.style.background = `hsl(${hue} 70% 45%)`

      document.body.appendChild(note)
      return
    }

    if (key === 'Backspace') {
      e.preventDefault()
      const notes = document.querySelectorAll('.note')
      if (notes.length > 0) {
        const last = notes[notes.length - 1]
        last.remove()
      }
      return
    }

    if (key === 'Escape') {
      const notes = document.querySelectorAll('.note')
      notes.forEach((n) => n.remove())
      return
    }
  }

  window.addEventListener('keydown', onKeyDown)
}