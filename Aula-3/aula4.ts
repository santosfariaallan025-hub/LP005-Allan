class ContaBancaria {
  private saldo: number;
  private historico: string[] = [];

  constructor(
    public readonly titular: string,
    saldoInicial: number
  ) {
    this.saldo = saldoInicial;
    this.historico.push(`Saldo inicial: R$${saldoInicial.toFixed(2)}`);
  }

  depositar(valor: number): boolean {
    if (valor <= 0) return false;
    this.saldo += valor;
    this.historico.push(`+ R$${valor.toFixed(2)}`);
    return true;
  }

  sacar(valor: number): boolean {
    if (valor <= 0 || valor > this.saldo) {
      this.historico.push(`- R$${valor.toFixed(2)} [falhou]`);
      return false;
    }
    this.saldo -= valor;
    this.historico.push(`- R$${valor.toFixed(2)}`);
    return true;
  }

  getSaldo(): number {
    return this.saldo;
  }

  exibirHistorico(): void {
    console.log(`\n${this.titular} | Saldo: R$${this.saldo.toFixed(2)}`);
    console.log(this.historico.join('\n'));
  }
}

const conta1 = new ContaBancaria("Allan", 1000);
conta1.depositar(300);
conta1.sacar(200);
conta1.sacar(1500);

const conta2 = new ContaBancaria("Maria", 500);
conta2.depositar(150);
conta2.sacar(100);

conta1.exibirHistorico();
conta2.exibirHistorico();