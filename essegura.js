const esSegura = (contrasena) => {

  const tieneLongitud = contrasena.length >= 8;

  const tieneNumero = /[0-9]/.test(contrasena);

  return tieneLongitud && tieneNumero;
};

console.log(esSegura("Essegura15")); // true, por ende es segura la contraseña