
function calcularJuros(){

let capital = Number(document.getElementById("capital").value);
let taxa = Number(document.getElementById("taxa").value) / 100;
let tempo = Number(document.getElementById("tempo").value);
let tipoDeJuros = document.getElementById("jurosescolhido").value;
let resultado;

if(tipoDeJuros == "jurosSimples"){
   let jurosS = (capital * taxa * tempo);
   let montante = (jurosS + capital);

   resultado = ("O valor do Juros Simples é de: R$ " + jurosS.toFixed(2) + "\n" +
    "O valor da sua Montante é de: R$ " + montante.toFixed(2))
   }

else if(tipoDeJuros == "jurosComposto"){
    let montante2 = capital * (1 + taxa) ** tempo;
    let juros2 = (montante2 - capital);

    resultado = ("O valor do seu Juros Composto é de: R$ " + juros2.toFixed(2) + "\n" + "\n" +
        "O valor da sua Montante é de: R$ " + montante2.toFixed(2));
    
}

else{
    resultado = ("Você não selecionou o Tipo de Juros Desejado.");
}

document.getElementById("resultado").innerText = resultado;

}


function limparDados(){
    let capital = String(document.getElementById("capital").value);
    let taxa = String(document.getElementById("taxa").value);
    let tempo = String(document.getElementById("tempo").value);
}



