class Treinamento {

    nome;
    cargaHoraria;
    data;

    cadastrar(nome, cargaHoraria, data) {

        this.nome = nome;
        this.cargaHoraria = cargaHoraria;
        this.data = data;

        return `
=== TREINAMENTO CADASTRADO ===

Nome: ${this.nome}
Carga Horária: ${this.cargaHoraria}
Data: ${this.data}
`;
    }

    consultar() {

        return `
=== DADOS DO TREINAMENTO ===

Nome: ${this.nome}
Carga Horária: ${this.cargaHoraria}
Data: ${this.data}
`;
    }

    editar(nome, cargaHoraria, data) {

        this.nome = nome;
        this.cargaHoraria = cargaHoraria;
        this.data = data;

        return `
=== TREINAMENTO ATUALIZADO ===

Nome: ${this.nome}
Carga Horária: ${this.cargaHoraria}
Data: ${this.data}
`;
    }

    excluir() {

        this.nome = "";
        this.cargaHoraria = "";
        this.data = "";

        return `
=== TREINAMENTO EXCLUÍDO ===
`;
    }

}