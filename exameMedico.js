class ExameMedico {

    colaborador;
    tipoExame;
    data;

    cadastrar(colaborador, tipoExame, data) {

        this.colaborador = colaborador;
        this.tipoExame = tipoExame;
        this.data = data;

        return `
=== EXAME MÉDICO CADASTRADO ===

Colaborador: ${this.colaborador}
Tipo de Exame: ${this.tipoExame}
Data: ${this.data}
`;
    }

    consultar() {

        return `
=== DADOS DO EXAME MÉDICO ===

Colaborador: ${this.colaborador}
Tipo de Exame: ${this.tipoExame}
Data: ${this.data}
`;
    }

    editar(tipoExame, data) {

        this.tipoExame = tipoExame;
        this.data = data;

        return `
=== EXAME MÉDICO ATUALIZADO ===

Tipo de Exame: ${this.tipoExame}
Data: ${this.data}
`;
    }

    excluir() {

        this.colaborador = "";
        this.tipoExame = "";
        this.data = "";

        return `
=== EXAME MÉDICO EXCLUÍDO ===
`;
    }

}