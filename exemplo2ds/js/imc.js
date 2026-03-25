$(document).ready(function () {
    $("#calcular").click(function () {
        let peso = parseFloat($("#n1").val());
        let altura = parseFloat($("#n2").val());

        if (!peso || peso <= 0 || !altura || altura <= 0) {
            $("#resultado").html("Informe peso e altura válidos.");
            return;
        }

        let imc = calcularIMC(peso, altura);
        let categoria = classificarIMC(imc);

        $("#resultado").html("IMC: " + imc.toFixed(2) + " (" + categoria + ")");
    });

    $("#limpar").click(function () {
        limpar();
    });
});

function limpar() {
    $("#n1").val("");
    $("#n1").focus();
    $("#n2").val("");
    $("#resultado").html("Resultado aparecerá aqui");
}

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

function classificarIMC(imc) {
    if (imc < 18.5) return "Abaixo do peso";
    if (imc < 25) return "Peso normal";
    if (imc < 30) return "Sobrepeso";
    return "Obesidade";
}