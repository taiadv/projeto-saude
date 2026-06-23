class EPIController {

    cadastrar(nome, quantidade, validade) {

        const epi = new EPI();

        return epi.cadastrar(
            nome,
            quantidade,
            validade
        );

    }

}