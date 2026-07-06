class ContaBancaria{
  titular:string;
  saldo:number;
  historico:string[];

  constructor(titular:string,saldo:number){
    this.titular = titular;
    this.saldo = saldo;
    this.historico = [];
    if(saldo > 0){
      this.historico.push(`deposito de R$${this.saldo}`);
    }
  }

  depositar(valor:number):void{
    this.saldo += valor;
    this.historico.push(`deposito de R$${valor}`);
    console.log(`deposito de R$${valor}`)
    this.exibirSaldo();
  }
  sacar(valor:number):void{
    if(valor > this.saldo){
      console.log(`saldo insuficiente.`);
      return;
    }

    this.saldo -= valor;
    this.historico.push(`saque de R$${valor}`);
    console.log(`saque de R$${valor}`);
    this.exibirSaldo();
  }

  exibirSaldo():void{
    console.log(`saldo: R$${this.saldo}`);
  }

  exibirHistorico():void{
    console.log(`----Extrato----`);
    if(this.historico.length === 0){
      console.log("nenhuma operação realizada.");
      return;
    }

    this.historico.forEach((operacao,indice) => {
      console.log(`${indice} - ${operacao}`);
    
    });
}
