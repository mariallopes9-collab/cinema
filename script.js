function enviarFormulario() {
    console.log("Apertou o botão")
    alert("Aperto")

    //capturar os valores e criar variavel para o objeto JSON
    let contacliente = new Object();

    contacliente.nome = document.getElementById("nome").value;
    contacliente.sobrenome = document.getElementById("sobrenome").value;
    contacliente.data = document.getElementById("data").value;
    contacliente.rg = document.getElementById("rg").value;
    contacliente.cpf = document.getElementById("cpf").value;
    contacliente.nacionalidade = document.getElementById("nacionalidade").value;
    contacliente.naturalidade = document.getElementById("naturalidade").value;
    contacliente.altura = document.getElementById("altura").value;
    contacliente.peso = document.getElementById("peso").value;
    contacliente.filme = document.getElementById("filme").value;

    let meuJson = JSON.stringify(contacliente)

    console.log(meuJson)
    console.log(contacliente.valueOf())

}