class Acidente {

    colaborador;
    data;
    descricao;

    registrar(colaborador, data, descricao) {

        this.colaborador = colaborador;
        this.data = data;
        this.descricao = descricao;

        return `
=== ACIDENTE REGISTRADO ===

Colaborador: ${this.colaborador}
Data: ${this.data}
Descrição: ${this.descricao}
`;
    }

    consultar() {

        return `
=== DADOS DO ACIDENTE ===

Colaborador: ${this.colaborador}
Data: ${this.data}
Descrição: ${this.descricao}
`;
    }

    editar(descricao) {

        this.descricao = descricao;

        return `
=== ACIDENTE ATUALIZADO ===

Descrição: ${this.descricao}
`;
    }

    excluir() {

        this.colaborador = "";
        this.data = "";
        this.descricao = "";

        return `
=== ACIDENTE EXCLUÍDO ===
`;
    }

}