class DocumentoIdentidad {
    constructor(numero) {
        this.numero = numero;
    }

    validar() {
        return false;
    }
}

class DNI extends DocumentoIdentidad {
    validar() {
        const dni = this.numero.toUpperCase();

        // Comprobar formato: 8 números y 1 letra válida
        if (!/^\d{8}[A-HJ-NP-TV-Z]$/.test(dni)) {
            return false;
        }

        // Comprobar que la letra corresponde al número
        const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
        const numero = parseInt(dni.substring(0, 8));

        return dni[8] === letras[numero % 23];
    }
}

class NIE extends DocumentoIdentidad {
    validar() {
        const nie = this.numero.toUpperCase();

        // Comprobar formato: X, Y o Z + 7 números + 1 letra
        if (!/^[XYZ]\d{7}[A-HJ-NP-TV-Z]$/.test(nie)) {
            return false;
        }

        // Sustituir X, Y y Z por 0, 1 y 2
        let numero = nie.substring(0, 8);
        numero = numero.replace("X", "0");
        numero = numero.replace("Y", "1");
        numero = numero.replace("Z", "2");

        // Comprobar la letra correspondiente
        const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
        const valor = parseInt(numero);

        return nie[8] === letras[valor % 23];
    }
}

// Crear objetos
const documentos = [
    new DNI("12345678Z"),
    new DNI("12345678A"),
    new DNI("87654321X"),
    new NIE("X1234567L"),
    new NIE("Y1234567X"),
    new NIE("Z1234567R"),
    new DocumentoIdentidad("12345678Z")
];

// Comprobar validación polimórfica
for (const documento of documentos) {
    console.log(
        documento.constructor.name,
        documento.numero,
        documento.validar()
    );
}
