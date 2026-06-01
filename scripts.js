let totalPedidos = 0;

function fazerPedido(produto) {

    totalPedidos++;

    document.getElementById("contador").textContent =
        `Total de pedidos: ${totalPedidos}`;

    console.log(`Pedido realizado: ${produto}`);

}



// let totalPedidos = 0;

//     // Abrir uma função chamada fazerPedido
//     // A função deve receber um parâmetro chamado produto

//     // Somar 1 ao total de pedidos realizados

//     // Procurar o elemento com id "contador"

//     // Atualizar o texto desse elemento usando a variável totalPedidos

//     // Registrar uma mensagem no console informando qual produto foi pedido
