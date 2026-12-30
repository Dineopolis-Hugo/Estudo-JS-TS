let idade = 18;

function verificaSeEMaiorDeIdade(idade){
    return idade >= 18 ? "Você é de maior" : "Você é de menor";
}

let altura = [ 1.75, 1.80, 1.65, 1.90, 2.00];
//array de alturas
let alto = [];
let baixo = [];

function verificaAltura(altura){
    for (let i =0; i < altura.length; i++){
        if (altura[i] >= 1.80){
            alto.push(altura[i]);
            //adiciona altura no array de altos
        }
        else{
            baixo.push(altura[i]);
            //adiciona altura no array de baixos
        }

}
return "Altos: " + alto + " Baixos: " + baixo;
//retorna os arrays de altos e baixos
}

function dizerOi(){
    console.log("Oi");
}
//função sem retorno VOID