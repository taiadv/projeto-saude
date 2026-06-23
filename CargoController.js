class CargoController {

    cadastrar(nome) {

        const cargo = new Cargo();

        return cargo.cadastrar(nome);

    }

}