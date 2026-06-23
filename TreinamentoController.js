class TreinamentoController {

    cadastrar(nome, cargaHoraria, data) {

        const treinamento = new Treinamento();

        return treinamento.cadastrar(
            nome,
            cargaHoraria,
            data
        );
    }

}