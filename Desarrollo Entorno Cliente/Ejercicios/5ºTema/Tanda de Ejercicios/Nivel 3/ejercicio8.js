class ValidadorClave {
  static PATRON_LONGITUD_SIN_ESPACIOS = /^\S{8,20}$/;
  static PATRON_MINUSCULA = /[a-z]/;
  static PATRON_MAYUSCULA = /[A-Z]/;
  static PATRON_DIGITO = /\d/;
  static PATRON_ESPECIAL = /[!@#$%&*_-]/;

  esSegura(clave) {
    if (typeof clave !== "string") {
      return false;
    }

    return (
      ValidadorClave.PATRON_LONGITUD_SIN_ESPACIOS.test(clave) &&
      ValidadorClave.PATRON_MINUSCULA.test(clave) &&
      ValidadorClave.PATRON_MAYUSCULA.test(clave) &&
      ValidadorClave.PATRON_DIGITO.test(clave) &&
      ValidadorClave.PATRON_ESPECIAL.test(clave)
    );
  }
}

// Pruebas en consola
const validador = new ValidadorClave();

console.log("Abcdef1!:", validador.esSegura("Abcdef1!"));// true
console.log("Cort@1A:", validador.esSegura("Cort@1A"));// false (7 caracteres)
console.log("Abcde 1!:", validador.esSegura("Abcde 1!"));// false (contiene espacio)
console.log("abcdef1!:", validador.esSegura("abcdef1!"));// false (falta mayúscula)
console.log("ABCDEF1!:", validador.esSegura("ABCDEF1!"));// false (falta minúscula)
console.log("Abcdefg!:", validador.esSegura("Abcdefg!"));// false (falta dígito)
console.log("Abcdef12:", validador.esSegura("Abcdef12"));// false (falta carácter especial)
console.log("Abcdef1+:", validador.esSegura("Abcdef1+"));// false ('+' no está en el conjunto)
console.log("A".repeat(18) + "1!:", validador.esSegura("A".repeat(18) + "1!")); // true (20 caracteres)
console.log("A".repeat(19) + "1!:", validador.esSegura("A".repeat(19) + "1!")); // false (21 caracteres)