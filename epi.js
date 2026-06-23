class EPI {

    nome;
    quantidade;
    validade;

    cadastrar(nome, quantidade, validade) {

        this.nome = nome;
        this.quantidade = quantidade;
        this.validade = validade;

        return `
=== EPI CADASTRADO ===

Nome: ${this.nome}
Quantidade: ${this.quantidade}
Validade: ${this.validade}
`;
    }

    consultar() {

        return `
=== DADOS DO EPI ===

Nome: ${this.nome}
Quantidade: ${this.quantidade}
Validade: ${this.validade}
`;
    }

    editar(quantidade, validade) {

        this.quantidade = quantidade;
        this.validade = validade;

        return `
=== EPI ATUALIZADO ===

Quantidade: ${this.quantidade}
Validade: ${this.validade}
`;
    }

    excluir() {

        this.nome = "";
        this.quantidade = "";
        this.validade = "";

        return `
=== EPI EXCLUÍDO ===
`;
    }

}