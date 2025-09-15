function calcularIMC(peso, altura) {

  const alturaMetros = altura / 100;
  
  const imc = peso / (alturaMetros * alturaMetros);
  
  return imc.toFixed(2);
}

console.log("Su indice de masa corporal es:");
console.log(calcularIMC(90, 170));