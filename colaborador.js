class Colaborador extends Pessoa {

    cargo;
    setor;

    cadastrar(nome, cpf, cargo, setor) {

        this.nome = nome;
        this.cpf = cpf;
        this.cargo = cargo;
        this.setor = setor;

        return `
=== COLABORADOR CADASTRADO ===

${this.exibirDados()}
Cargo: ${this.cargo}
Setor: ${this.setor}
`;
    }

    consultar() {

        return `
=== DADOS DO COLABORADOR ===

${this.exibirDados()}
Cargo: ${this.cargo}
Setor: ${this.setor}
`;
    }

    editar(cargo, setor) {

        this.cargo = cargo;
        this.setor = setor;

        return `
=== COLABORADOR ATUALIZADO ===

Cargo: ${this.cargo}
Setor: ${this.setor}
`;
    }

    excluir() {

        this.nome = "";
        this.cpf = "";
        this.cargo = "";
        this.setor = "";

        return `
=== COLABORADOR EXCLUÍDO ===
`;
    }

}