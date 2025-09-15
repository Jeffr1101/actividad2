const contarPalabras = (cadena) => {
  const cadenaLimpia = cadena.trim();

  const palabras = cadenaLimpia.split(' ');

  return palabras.length;
};

console.log(contarPalabras("123456890 jshsjahs hshshs")); // retorna 3 palabras