function apresentar(nome:string):void{
    console.log(`Bem-vindo ${nome}, ao curso de JavaScript!`)
}

function exibirData():void{
    console.log(new Date().toLocaleDateString());
}

apresentar("Allan");
apresentar("Arthur");
apresentar("Pedro");

exibirData();
exibirData();
exibirData();