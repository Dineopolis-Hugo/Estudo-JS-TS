let idade = 19;

switch (idade){
    case 18:
        console.log("Você tem 18 anos");
        break;
    case 19:
        console.log("Você tem 19 anos");
        break;
    case 20:
        console.log("Você tem 20 anos");
        break;
    default:
        console.log("Você não tem 18, 19 ou 20 anos");            
}

let paymentStatus = "PAID";
switch (paymentStatus){
    case "PAID":{
        console.log("Pago")
    }
    break;
    case "PENDING":{
        console.log("Pendente")
    }
    break;
    case "FAILED":{
        console.log("Falhou")
    }
    break;
    default:{
        console.log ("Status desconhecido")
    }
}
//Switch case


//Condicionais
nome = "Hugo";
idade = 19;
if (nome === "Hugo" && idade === 19) {
    console.log("Olá Hugo, você tem 19 anos");
}
else if (nome === "Hugo"){
    console.log("Olá Hugo");
}
else if (idade === 19){
    console.log ("Você tem 19 anos");
}
else{
    console.log ("Usuário desconhecido")
}

//Operador ternário

let dinheiro = 100;
console.log(dinheiro > 0 ? "Você ta com a grana" : "Você ta liso");

let altura = 1.75;
console.log(altura > 2.00 ? "Você é um Titã" : "Você não é um Titã");

