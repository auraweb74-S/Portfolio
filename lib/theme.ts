export const themeStorageKey = 'portfolio-theme'
export const themeMediaQuery = '(prefers-color-scheme: dark)'
const themeChangeEvent = 'portfolio-theme-change'

// Le CSS suit le système avant le rendu. Le script ne lit que le choix explicite.
export const themeScript = `try { const theme = localStorage.getItem(${JSON.stringify(themeStorageKey)}); if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme; } catch {}`

export function isDarkTheme() {
  const theme = document.documentElement.dataset.theme
  return theme ? theme === 'dark' : window.matchMedia(themeMediaQuery).matches
}

export function changeTheme(theme: 'dark' | 'light') {
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem(themeStorageKey, theme)
  } catch {
    // Le choix reste actif dans l’onglet si le stockage est indisponible.
  }
  window.dispatchEvent(new Event(themeChangeEvent))
}

export function subscribeToTheme(update: () => void) {
  const media = window.matchMedia(themeMediaQuery)
  function synchronize(event: StorageEvent) {
    if (event.key !== themeStorageKey && event.key !== null) return
    if (event.newValue === 'light' || event.newValue === 'dark') document.documentElement.dataset.theme = event.newValue
    else delete document.documentElement.dataset.theme
    update()
  }

  media.addEventListener('change', update)
  window.addEventListener(themeChangeEvent, update)
  window.addEventListener('storage', synchronize)
  return () => {
    media.removeEventListener('change', update)
    window.removeEventListener(themeChangeEvent, update)
    window.removeEventListener('storage', synchronize)
  }
}
