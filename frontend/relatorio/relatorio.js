const containerPedidos = document.querySelector('.relatorio-pedido');
const gerarPdf = document.querySelector('#btnImprimir');
const btnFiltrar = document.querySelector('#btnFiltrar');
const btnLimpar = document.querySelector('#btnLimpar');

let guardarPedidos = [];

gerarPdf.addEventListener('click', () => {
    window.print();
});


btnLimpar.addEventListener('click', () => {
    document.querySelector('#dataInicio').value = '';
    document.querySelector('#dataFim').value = '';
    renderizarPedidos(guardarPedidos);
});

function formatarMoeda(valor) {
    return `R$ ${valor.toFixed(2).replace('.', ',')}`;
}

function atualizarResumo(pedidos) {
    let totalVendido = 0;

    pedidos.forEach(pedido => {
        totalVendido += pedido.total;
    });

    const quantidade = pedidos.length;
    const ticketMedio = quantidade > 0 ? totalVendido / quantidade : 0;

    document.querySelector('#resumoTotal').textContent = formatarMoeda(totalVendido);
    document.querySelector('#resumoQuantidade').textContent = quantidade;
    document.querySelector('#resumoTicket').textContent = formatarMoeda(ticketMedio);
}

async function buscarPedidos() {
    const resposta = await fetch(`${API_URL}/pedidos`);
    const dados = await resposta.json();
    return dados;
}

function renderizarPedidos(pedidos) {
    atualizarResumo(pedidos);
    containerPedidos.innerHTML = '';

    pedidos.forEach(pedido => {
        const dataPedido = new Date(pedido.dataHora);
        const dataFormatada = `${dataPedido.toLocaleDateString('pt-BR')} ${dataPedido.toLocaleTimeString('pt-BR')}`;

        let htmlItens = '';
        pedido.items.forEach(item => {
            htmlItens += `<li>
                            <span>${item.quantidade} ${item.nomeItems}</span>
                            <span>R$ ${(item.valorItems * item.quantidade).toFixed(2).replace('.', ',')}</span>
                          </li>`;
        });

        const divPedido = `<div class="card-pedido">
                                <div class="card-cabecalho">
                                    <h3>Cliente: ${pedido.nomeCliente}</h3>
                                    <span>${dataFormatada}</span>
                                </div>
                                <p class="card-endereco">${pedido.enderecoCliente || 'Endereço não informado'}</p>
                                <ul class="card-itens">
                                    ${htmlItens}
                                </ul>
                                <p class="card-total">
                                    <span>TOTAL:</span>
                                    <span>R$ ${pedido.total.toFixed(2).replace('.', ',')}</span>
                                </p>
                            </div>`;

        containerPedidos.innerHTML += divPedido;
    });
}

async function inicializar() {
    guardarPedidos = await buscarPedidos();
    renderizarPedidos(guardarPedidos);
}
inicializar();

btnFiltrar.addEventListener('click', () => {
    const valorInicio = document.querySelector('#dataInicio').value;
    const valorFim = document.querySelector('#dataFim').value;

    if (!valorInicio || !valorFim) {
        alert('Selecione a data inicial e a data final.');
        return;
    }

    const dataInicio = new Date(`${valorInicio}T00:00:00`);
    const dataFim = new Date(`${valorFim}T23:59:59.999`);

    if (dataInicio > dataFim) {
        alert('A data inicial não pode ser maior que a data final.');
        return;
    }

    const pedidosFiltrados = guardarPedidos.filter(pedido => {
        const dataPedido = new Date(pedido.dataHora);
        return dataPedido >= dataInicio && dataPedido <= dataFim;
    });

    renderizarPedidos(pedidosFiltrados);
});