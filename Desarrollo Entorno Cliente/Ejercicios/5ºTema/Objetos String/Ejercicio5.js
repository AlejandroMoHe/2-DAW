const rutaWindows = String.raw`c:\usuarios\alumno_daw\proyectos\tema5\index.js`;
console.log("Ruta Windows:", rutaWindows);

// Separar el registro por (;)
const registro = "1042; García López, Ana; DAW2; 8.75";
const campos = registro.split(";");

// Se limpia los espacios
const id = campos[0].trim();
const nombreRaw = campos[1].trim(); // "García López, Ana"
const grupo = campos[2].trim();     // "DAW2"
const nota = campos[3].trim();      // "8.75"

// Separar apellidos y nombre por coma
const partesNombre = nombreRaw.split(",");
const apellidos = partesNombre[0].trim(); // "García López"
const nombre = partesNombre[1].trim();    // "Ana"

const fichaFormateada = `Alumno/a: ${nombre} ${apellidos} | Grupo: ${grupo} | Nota: ${nota}`;
console.log(fichaFormateada);