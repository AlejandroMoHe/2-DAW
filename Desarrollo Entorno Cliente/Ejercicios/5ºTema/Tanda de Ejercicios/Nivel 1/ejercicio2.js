class Envio {
  constructor(destinatario, cp) {
    this.destinatario = destinatario;
    this.cp = cp;
  }

  esDestinoAndaluz() {
    const patronAndalucia = /^(04|11|14|18|21|23|29|41)\d{3}$/;
    return patronAndalucia.test(this.cp);
  }
}

// Tres instancias distintas
const envio1 = new Envio("Lucía Morales", "18001"); // Granada (18) -> true
const envio2 = new Envio("Carlos Ruiz", "28013");   // Madrid (28) -> false
const envio3 = new Envio("Sofía Vega", "410104");   // 6 dígitos -> false

console.log(`${envio1.destinatario} (${envio1.cp}):`, envio1.esDestinoAndaluz());
console.log(`${envio2.destinatario} (${envio2.cp}):`, envio2.esDestinoAndaluz());
console.log(`${envio3.destinatario} (${envio3.cp}):`, envio3.esDestinoAndaluz());