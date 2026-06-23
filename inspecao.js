class Inspecao {

    local;
    data;
    observacao;

    cadastrar(local, data, observacao) {

        this.local = local;
        this.data = data;
        this.observacao = observacao;

        return `
=== INSPEÇÃO CADASTRADA ===

Local: ${this.local}
Data: ${this.data}
Observação: ${this.observacao}
`;
    }

    consultar() {

        return `
=== DADOS DA INSPEÇÃO ===

Local: ${this.local}
Data: ${this.data}
Observação: ${this.observacao}
`;
    }

    editar(observacao) {

        this.observacao = observacao;

        return `
=== INSPEÇÃO ATUALIZADA ===

Observação: ${this.observacao}
`;
    }

    excluir() {

        this.local = "";
        this.data = "";
        this.observacao = "";

        return `
=== INSPEÇÃO EXCLUÍDA ===
`;
    }

}