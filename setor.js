class Setor {

    nome;

    cadastrar(nome) {

        this.nome = nome;

        return `
=== SETOR CADASTRADO ===

Setor: ${this.nome}
`;
    }

    consultar() {

        return `
=== DADOS DO SETOR ===

Setor: ${this.nome}
`;
    }

    editar(nome) {

        this.nome = nome;

        return `
=== SETOR ATUALIZADO ===

Setor: ${this.nome}
`;
    }

    excluir() {

        this.nome = "";

        return `
=== SETOR EXCLUÍDO ===
`;
    }

}