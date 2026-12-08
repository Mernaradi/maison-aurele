// Väntar med att köra funktionen tills det har varit tyst i `delay` millisekunder.
// Varje nytt anrop nollställer timern, så bara det sista anropet körs.
export function debounce(callback, delay) {
  let timeoutId

  return (...args) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => {
      callback(...args)
    }, delay)
  }
}
