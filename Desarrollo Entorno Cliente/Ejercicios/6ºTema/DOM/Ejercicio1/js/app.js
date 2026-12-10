// ---> TAREAS PARA EL ALUMNADO:
// 1: Selecciona el elemento con ID "playa-destacada" usando getElementById.
let playaID = document.getElementById("playa-destacada");
console.log("Tarea 1", playaID)

// 2: Selecciona el mismo elemento con ID "playa-destacada" usando querySelector.
let playaID2 = document.querySelector("#playa-destacada")
console.log("Tarea 2", playaID2)

// 3: Selecciona el botón con ID "btn-reserva" usando getElementById y cámbiale el texto a "Reservada".
let boton = document.getElementById("btn-reserva")
boton.textContent = "Reservada"
console.log(boton.textContent)

// 4. Comprueba qué devuelve getElementById("#playa-destacada") (con almohadilla) y explica por consola por qué falla.
let fallo = document.getElementById("#playa-destacada")
console.log(fallo, "Esto fallo ya que getElementById recoge el nombre del id no su 'tipo', devuelve null ya que no hay ningún ID que se llame '#playa-destacada'")