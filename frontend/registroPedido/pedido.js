const produtos = document.querySelector('.produtos');
const containerProdutos = document.querySelector('.produtos');
const cabecalho = document.querySelector('.cabecalho');
const carrinho = document.querySelector('.carrinho-fixa');
const painelCarrinho = document.querySelector('.painel-carrinho');
const valorTotal = document.querySelector('.valor-total');
const listaCarrinho = document.querySelector('.lista-carrinho');
const btnFinalizar = document.querySelector('.btn-finalizar');
const formsCliente = document.querySelector('.form-cliente');
const modalSobreposto = document.querySelector('.modal-sobreposto');
const btnFechar = document.querySelector('.modal-fechar');

btnFechar.addEventListener('click', (acao) => {
modalSobreposto.classList.add('oculto');
});


async function buscarProdutos() {
    const resposta = await fetch(`${API_URL}/produtos`);
    const dados = await resposta.json();
    return dados;
};

function renderizarProdutos(produtos) {
    containerProdutos.innerHTML = '';
    produtos.forEach(produto => {
        const divProduto = `<div class="produto" data-categoria="${produto.categoriaProduto}" data-id="${produto.idProduto}">
                                <div class="produto-info">
                                    <h3 class="produto-nome">${produto.nomeProduto}</h3>
                                    <p class="produto-descricao">${produto.descricaoProduto}</p>
                                    <p class="produto-preco" data-preco-unitario="${produto.precoProduto}">R$ ${produto.precoProduto.toFixed(2)}</p>
                                    <div class="produto-acao">
                                        <div class="quantidade">
                                            <button class="btn-menos">-</button>
                                            <span class="quantidade-valor">0</span>
                                            <button class="btn-mais">+</button>
                                        </div>
                                    </div>
                                    <input type="text" class="produto-observacao oculto" placeholder=" exemplo: sem cebola">
                                </div>
                                <img src="${API_URL}/uploads/${produto.imagemProduto}" alt="${produto.nomeProduto}" class="produto-imagem">
                            </div>`;

        containerProdutos.innerHTML += divProduto;
    });
};

async function inicializar(){
    const listaProduto = await buscarProdutos();
    renderizarProdutos(listaProduto);
}
inicializar();

containerProdutos.addEventListener('click', (acao) => {
    if (acao.target.tagName !== 'BUTTON') {
        return;
    };

    if (acao.target.classList.contains('btn-mais')) {
        const produtoGeral = acao.target.closest('.produto');
        const quantidadeValor = produtoGeral.querySelector('.quantidade-valor');
        let quantidade  = parseInt(quantidadeValor.textContent);
        quantidade++;
        quantidadeValor.textContent = quantidade;
        const observacao = produtoGeral.querySelector('.produto-observacao');
        if(quantidade > 0){
            observacao.classList.remove('oculto');
        };
        atualizarCarrinho();
    };

    if (acao.target.classList.contains('btn-menos')) {
        const produtoGeral = acao.target.closest('.produto');
        const quantidadeValor = produtoGeral.querySelector('.quantidade-valor');
        let quantidade  = parseInt(quantidadeValor.textContent);
        if (quantidade > 0){
            quantidade--;
            quantidadeValor.textContent = quantidade;
        };
        const observacao = produtoGeral.querySelector('.produto-observacao');
        if(quantidade === 0){
            observacao.classList.add('oculto');
        };
        atualizarCarrinho();
    };
});

carrinho.addEventListener('click', (acao) => {
    painelCarrinho.classList.toggle('oculto');
});

function atualizarCarrinho(){
    const produto = document.querySelectorAll('.produto');
    const imagemProduto = document.querySelector('.produto-imagem');
    let totalItens = 0;
    let totalGeral = 0;
    
    listaCarrinho.innerHTML = '';

    produto.forEach(produto => {
        const quantidadeValor = produto.querySelector('.quantidade-valor');
        const precoUnitario = produto.querySelector('.produto-preco');
        const nomeProduto = produto.querySelector('.produto-nome');
        let quantidade = parseInt(quantidadeValor.textContent);
        let precoUnit = parseFloat(precoUnitario.dataset.precoUnitario);
        let subtotal = 0;
        let produtoNome= nomeProduto.textContent;   
        
        if (quantidade > 0 ) {
            const infoCarrinho = document.createElement('li');
            
            nomeProduto;
            // quantidade × preço
            subtotal = quantidade * precoUnit;
            // soma de todas as quantidades
            totalItens += quantidade;
            // soma de todos os subtotais
            totalGeral += subtotal;

            infoCarrinho.textContent = `${quantidade} ${produtoNome} R$ ${subtotal.toFixed(2)} `; //${imagemProduto}
            listaCarrinho.appendChild(infoCarrinho);
        };
    });

    const quantidadeItens = document.querySelector('.quantidade-item');
    const valorTotal = document.querySelector('.valor-total');
    quantidadeItens.textContent = totalItens;
    valorTotal.textContent = `R$ ${totalGeral.toFixed(2)} `;
};

cabecalho.addEventListener('click', (acao) => {
    if(acao.target.tagName !== 'BUTTON'){
        return;
    };

    const clickCategoria = acao.target.dataset.categoria;
    const produto = document.querySelectorAll('.produto');
    produto.forEach(produto => {
       
        if (produto.dataset.categoria === clickCategoria) {
            produto.classList.remove('oculto');
        } else {
            produto.classList.add('oculto');
        };
    });
    
});

function itensPedido() {
    const produto = document.querySelectorAll('.produto');
    const itens = [];

    produto.forEach(produto => {
        const quantidade = parseInt(produto.querySelector('.quantidade-valor').textContent);

        if(quantidade > 0){
            const item = {
                nomeItems: produto.querySelector('.produto-nome').textContent,
                valorItems: parseFloat(produto.querySelector('.produto-preco').dataset.precoUnitario),
                quantidade: quantidade,
                observacao: produto.querySelector('.produto-observacao').value
            };
            itens.push(item);
        };
    });
    return itens;
};

function resetarCarrinho(){
    const produto = document.querySelectorAll('.produto');
    produto.forEach(produto => {
        produto.querySelector('.quantidade-valor').textContent = '0';
        produto.querySelector('.produto-observacao').value = '';
        produto.querySelector('.produto-observacao').classList.add('oculto');
    });
    atualizarCarrinho();
}

formsCliente.addEventListener('submit', async (acao) => {
    acao.preventDefault();
    const nomeCliente = formsCliente.querySelector('#nomeCliente').value;
    const enderecoCliente = formsCliente.querySelector('#enderecoCliente').value;
    

    const pedidoFinal = {
        nomeCliente: nomeCliente,
        enderecoCliente: enderecoCliente,
        itemPedidos: itensPedido(),
    };

    if(!pedidoFinal.nomeCliente){
        alert("Preencha o nome do cliente!");
        return;
    }

    try{
        const registrarPedido = await fetch('${API_URL}/pedidos', {
            method: 'POST',
            headers:{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(pedidoFinal),

        });

        const enviar = await registrarPedido.json();

        if (registrarPedido.ok) {
            alert("Pedido Registrado com sucesso!");
            formsCliente.reset();
            resetarCarrinho();
            modalSobreposto.classList.add('oculto');
            const painelCarrinho = document.querySelector('.painel-carrinho');
            painelCarrinho.classList.add('oculto');
        } else {
            alert("Erro ao registrar pedido. Tente novamente.");
        };
    }catch (erro){
        alert("Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.");
    }
});

btnFinalizar.addEventListener('click', (acao) => {
   const validarItem = itensPedido();

    if(validarItem.length === 0){
        alert("Adicione pelo menos um item ao pedido!");
        return;
    }else{
        modalSobreposto.classList.remove('oculto');
    };
});

