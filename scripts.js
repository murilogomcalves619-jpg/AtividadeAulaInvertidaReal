let totalPedidos = 0;
let faturamento = 0;

function fazerPedido(produto, preco) {

    totalPedidos++;

    faturamento += preco;

    document.getElementById("contador").textContent =
        `Total de pedidos: ${totalPedidos}`;

    document.getElementById("faturamento").textContent =
        `Faturamento: R$ ${faturamento.toFixed(2)}`;

    console.log(`Pedido realizado: ${produto} - R$ ${preco.toFixed(2)}`);

}


// let totalPedidos = 0;
// let faturamento = 0;

// Abrir uma função chamada fazerPedido
// A função deve receber os parâmetros produto e preco

// Somar 1 ao total de pedidos realizados

// Adicionar o preço do produto ao faturamento total

// Procurar o elemento com id "contador"

// Atualizar o texto desse elemento usando a variável totalPedidos

// Procurar o elemento com id "faturamento"

// Atualizar o texto desse elemento usando a variável faturamento

// Registrar uma mensagem no console informando
// qual produto foi pedido e qual era o seu preço