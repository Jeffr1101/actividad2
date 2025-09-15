function esPrimo(numero) {
  if (numero <= 1) {
    return false;
  }
  for (let i = 2; i * i <= numero; i++) {
    if (numero % i === 0) {
      return false;
    }
  }
  return true;
}

function esPrimoYMayorQue10(numero) {
  if (numero > 10 && esPrimo(numero)) {
    return true;
  }
  return false;
}

// Ejemplos de uso
console.log(esPrimoYMayorQue10(11));  // verdadero
console.log(esPrimoYMayorQue10(7));   // falso
console.log(esPrimoYMayorQue10(12));  // falso
console.log(esPrimoYMayorQue10(1));   // falso