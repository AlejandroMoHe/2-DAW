class PerfilUsuario {
  #alias;
  static PATRON_ALIAS = /^[a-zA-Z]\w{3,11}$/;

  constructor(aliasInicial = "usuario_1") {
    this.alias = aliasInicial;
  }

  get alias() {
    return this.#alias;
  }

  set alias(nuevoAlias) {
    if (
      typeof nuevoAlias !== "string" ||
      !PerfilUsuario.PATRON_ALIAS.test(nuevoAlias)
    ) {
      console.error(
        `Error: el alias "${nuevoAlias}" no es válido.`
      );
      return;
    }

    this.#alias = nuevoAlias;
  }
}

const perfil = new PerfilUsuario("carlos_dev99");
console.log("Alias inicial:", perfil.alias);

perfil.alias = "Ana2";
console.log("Alias válido:", perfil.alias);

perfil.alias = "123user";
console.log("Tras fallar (empieza por número):", perfil.alias);

perfil.alias = "abc";
console.log("Tras fallar (muy corto):", perfil.alias);

perfil.alias = "usuario_muy_largo_123";
console.log("Tras fallar (muy largo):", perfil.alias);

perfil.alias = "ana dev";
console.log("Tras fallar (espacio):", perfil.alias);

perfil.alias = "ana-dev";
console.log("Tras fallar (guion medio):", perfil.alias);