const esMultiplo = (numero) => {
  if (numero % 3 === 0 && numero % 15 === 0) {
    return true;
  } else {
    return false;
  }
};

let resultado1 = esMultiplo(15);

console.log(resultado1);