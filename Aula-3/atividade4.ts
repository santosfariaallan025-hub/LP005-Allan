let opcao: number = 0;

do {
    console.log("===== MENU =====");
    console.log("1 - Calcular soma");
    console.log("2 - Exibir contagem");
    console.log("0 - Sair");
    console.log("================");

    opcao = 0;

    switch (opcao) {
        case 1:
            console.log("Calculando soma...");
            break;

        case 2:
            console.log("Exibindo contagem...");
            break;

        case 0:
            console.log("Saindo do programa...");
            break;

        default:
            console.log("Opção inválida!");
    }

} while (opcao !== 0);
console.log("Sistema Encerrado");