let totalColaboradores = 0;
let totalEpis = 0;
let totalAcidentes = 0;
let totalExames = 0;

const controller = new ColaboradorController();
const cargoController = new CargoController();
const setorController = new SetorController();
const epiController = new EPIController();
const acidenteController = new AcidenteController();
const exameController = new ExameMedicoController();
const treinamentoController = new TreinamentoController();
const inspecaoController = new InspecaoController();



// =========================
// COLABORADOR
// =========================

document.getElementById("btnCadastrar")
.addEventListener("click", function () {

    const nome = document.getElementById("nome").value;
    const cpf = document.getElementById("cpf").value;
    const cargo = document.getElementById("cargo").value;
    const setor = document.getElementById("setor").value;

    const resultado = controller.cadastrar(
        nome,
        cpf,
        cargo,
        setor
    );

    document.getElementById("resultado").value +=
    resultado + "\n\n";

totalColaboradores++;

document.getElementById("totalColaboradores").innerText =
    totalColaboradores;
});
// =========================
// CARGO
// =========================

document.getElementById("btnCargo")
.addEventListener("click", function () {

    const nome =
        document.getElementById("nomeCargo").value;

    const resultado =
        cargoController.cadastrar(nome);

    document.getElementById("resultado").value +=
        resultado + "\n\n";

});
// =========================
// SETOR
// =========================

document.getElementById("btnSetor")
.addEventListener("click", function () {

    const nome =
        document.getElementById("nomeSetor").value;

    const resultado =
        setorController.cadastrar(nome);

    document.getElementById("resultado").value +=
        resultado + "\n\n";

});

// =========================
// EPI
// =========================

document.getElementById("btnEpi")
.addEventListener("click", function () {

    const nome = document.getElementById("nomeEpi").value;

    const quantidade =
        document.getElementById("quantidade").value;

    const validade =
        document.getElementById("validade").value;

    const resultado =
        epiController.cadastrar(
            nome,
            quantidade,
            validade
        );
document.getElementById("resultado").value +=
    resultado + "\n\n";

totalEpis++;

document.getElementById("totalEpis").innerText =
    totalEpis;
});


// =========================
// ACIDENTE
// =========================

document.getElementById("btnAcidente")
.addEventListener("click", function () {

    const colaborador =
        document.getElementById("colaboradorAcidente").value;

    const data =
        document.getElementById("dataAcidente").value;

    const descricao =
        document.getElementById("descricao").value;

    const resultado =
        acidenteController.registrar(
            colaborador,
            data,
            descricao
        );

   document.getElementById("resultado").value +=
    resultado + "\n\n";

totalAcidentes++;

document.getElementById("totalAcidentes").innerText =
    totalAcidentes;
});

// =========================
// EXAME MÉDICO
// =========================

document.getElementById("btnExame")
.addEventListener("click", function () {

    const colaborador =
        document.getElementById("colaboradorExame").value;

    const tipoExame =
        document.getElementById("tipoExame").value;

    const data =
        document.getElementById("dataExame").value;

    const resultado =
        exameController.cadastrar(
            colaborador,
            tipoExame,
            data
        );

 document.getElementById("resultado").value +=
    resultado + "\n\n";

totalExames++;

document.getElementById("totalExames").innerText =
    totalExames;
});

// =========================
// TREINAMENTO
// =========================

document.getElementById("btnTreinamento")
.addEventListener("click", function () {

    const nome =
        document.getElementById("nomeTreinamento").value;

    const cargaHoraria =
        document.getElementById("cargaHoraria").value;

    const data =
        document.getElementById("dataTreinamento").value;

    const resultado =
        treinamentoController.cadastrar(
            nome,
            cargaHoraria,
            data
        );

    document.getElementById("resultado").value +=
        resultado + "\n\n";

});

// =========================
// INSPEÇÃO
// =========================

document.getElementById("btnInspecao")
.addEventListener("click", function () {

    const local =
        document.getElementById("localInspecao").value;

    const data =
        document.getElementById("dataInspecao").value;

    const observacao =
        document.getElementById("observacao").value;

    const resultado =
        inspecaoController.cadastrar(
            local,
            data,
            observacao
        );

    document.getElementById("resultado").value +=
        resultado + "\n\n";

});
// =========================
// MENU
// =========================

function esconderTodas() {
    document.getElementById("telaDashboard").style.display = "none";
    document.getElementById("telaColaborador").style.display = "none";
    document.getElementById("telaCargo").style.display = "none";
    document.getElementById("telaSetor").style.display = "none";
    document.getElementById("telaEpi").style.display = "none";
    document.getElementById("telaAcidente").style.display = "none";
    document.getElementById("telaExame").style.display = "none";
    document.getElementById("telaTreinamento").style.display = "none";
    document.getElementById("telaInspecao").style.display = "none";
    document.getElementById("telaRelatorio").style.display = "none";
}
function mostrarDashboard() {
    esconderTodas();
    document.getElementById("telaDashboard").style.display = "block";
}

function mostrarColaborador() {
    esconderTodas();
    document.getElementById("telaColaborador").style.display = "block";
}

function mostrarCargo() {
    esconderTodas();
    document.getElementById("telaCargo").style.display = "block";
}

function mostrarSetor() {
    esconderTodas();
    document.getElementById("telaSetor").style.display = "block";
}

function mostrarEpi() {
    esconderTodas();
    document.getElementById("telaEpi").style.display = "block";
}

function mostrarAcidente() {
    esconderTodas();
    document.getElementById("telaAcidente").style.display = "block";
}

function mostrarExame() {
    esconderTodas();
    document.getElementById("telaExame").style.display = "block";
}

function mostrarTreinamento() {
    esconderTodas();
    document.getElementById("telaTreinamento").style.display = "block";
}

function mostrarInspecao() {
    esconderTodas();
    document.getElementById("telaInspecao").style.display = "block";
}

function mostrarRelatorio() {
    esconderTodas();
    document.getElementById("telaRelatorio").style.display = "block";
}

mostrarDashboard();