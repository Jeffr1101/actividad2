const administrador = {
  usuario: "admin",
  contrasena: "123456"
};

const iniciarSesion = (usuario, contrasena) => {
  const usuarioCorrecto = usuario === administrador.usuario;
  const contrasenaCorrecta = contrasena === administrador.contrasena;
  return usuarioCorrecto && contrasenaCorrecta;
};

console.log(iniciarSesion("admin", "123456"));

console.log(iniciarSesion("admin", "654321"));

console.log(iniciarSesion("usuario", "123456"));

console.log(iniciarSesion("usuario", "654321"));
