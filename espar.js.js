function esPar(numero) {
  // El operador de módulo (%) retorna el residuo de una división.
  // Si el residuo de la división del número entre 2 es 0, significa que el número es par.
  if (numero % 2 === 0) {
    return true;
  } else {
    return false;
  }
}