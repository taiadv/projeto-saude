class ColaboradorController {

    cadastrar(nome, cpf, cargo, setor) {

        const colaborador = new Colaborador();

        return colaborador.cadastrar(
            nome,
            cpf,
            cargo,
            setor
        );

    }

}