// Skapar en funktion som väntar innan den körs
export function debounce(callback, delay) {
  // Sparar timern
  let timeoutId;

  // Returnerar en funktion som kan anropas flera gånger
  return (...args) => {
    // Avbryter den tidigare timern
    clearTimeout(timeoutId);

    // Startar en ny timer
    timeoutId = setTimeout(() => {
      callback(...args);
    }, delay);
  };
}
