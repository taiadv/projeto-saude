class ExameMedicoController {

    cadastrar(colaborador, tipoExame, data) {

        const exame = new ExameMedico();

        return exame.cadastrar(
            colaborador,
            tipoExame,
            data
        );

    }

}