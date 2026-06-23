class AcidenteController {

    registrar(colaborador, data, descricao) {

        const acidente = new Acidente();

        return acidente.registrar(
            colaborador,
            data,
            descricao
        );

    }

}
