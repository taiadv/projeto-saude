class InspecaoController {

    cadastrar(local, data, observacao) {

        const inspecao = new Inspecao();

        return inspecao.cadastrar(
            local,
            data,
            observacao
        );

    }

}