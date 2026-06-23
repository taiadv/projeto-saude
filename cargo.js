class Cargo {

    nome;

    cadastrar(nome) {

        this.nome = nome;

        return `
=== CARGO CADASTRADO ===

Cargo: ${this.nome}
`;
    }

    consultar() {

        return `
=== DADOS DO CARGO ===

Cargo: ${this.nome}
`;
    }

    editar(nome) {

        this.nome = nome;

        return `
=== CARGO ATUALIZADO ===

Cargo: ${this.nome}
`;
    }

    excluir() {

        this.nome = "";

        return `
=== CARGO EXCLUÍDO ===
`;
    }

}