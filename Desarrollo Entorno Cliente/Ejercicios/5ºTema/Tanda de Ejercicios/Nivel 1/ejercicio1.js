const trafico = {
  // 4 dígitos seguidos de 3 consonantes mayúsculas (sin vocales, Ñ ni Q)
  patronMatricula: /^\d{4}[BCDFGHJKLMNPRSTVWXYZ]{3}$/,

  esValida(matricula) {
    return this.patronMatricula.test(matricula);
  }
};

// Pruebas en consola
console.log("4829KLP:", trafico.esValida("4829KLP"));   // true (válida)
console.log("1234ABC:", trafico.esValida("1234ABC"));   // false (contiene vocal A)
console.log("9999ÑLP:", trafico.esValida("9999ÑLP"));   // false (contiene Ñ)
console.log("5678QRT:", trafico.esValida("5678QRT"));   // false (contiene Q)
console.log("4829klp:", trafico.esValida("4829klp"));   // false (minúsculas)
console.log("4829 KLP:", trafico.esValida("4829 KLP")); // false (tiene espacio)
console.log("482KLP:", trafico.esValida("482KLP"));     // false (solo 3 dígitos)