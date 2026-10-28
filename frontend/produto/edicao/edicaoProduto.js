const produtos = document.querySelectorAll('.produto-editavel');
const cabecalho = document.querySelector('.cabecalho');
const btnCancelarModal = document.querySelector('.btn-cancelar');
const listaEdicao = document.querySelector('.lista-edicao-produto');
const modalSobrePosto = document.querySelector('.modal-sobreposto');
const fecharModal = document.querySelector('.modal-fechar');
const editarForms = document.querySelector('#form-edicao');
const containerProdutos = document.querySelector('.lista-edicao-produto');
let produtoEmEdicao = null;

cabecalho.addEventListener('click', (acao) => {
    if (acao.target.tagName !== 'BUTTON') {
        return;
    }

    const clickCategoria = acao.target.dataset.categoria;

    produtos.forEach(produtoEditavel => {
        if (produtoEditavel.dataset.categoria === clickCategoria) {
            produtoEditavel.classList.remove('oculto');
        } else {
            produtoEditavel.classList.add('oculto');
        }
    });
});

async function buscarProdutos() {
    const resposta = await fetch(`${API_URL}/produtos`);
    const dados = await resposta.json();
    return dados;
}

async function enviarImagem(arquivo) {
    const formData = new FormData();
    formData.append('arquivo', arquivo);

    const resposta = await fetch(`${API_URL}/produtos/upload`, {
        method: "POST",
        body: formData
    });

    const dados = await resposta.json();
    return dados.nomeArquivo;
}

function renderizarProdutos(produtos) {
    containerProdutos.innerHTML = '';
    produtos.forEach(produto => {
        const divProduto = `
            <div class="produto-principal" data-categoria="${produto.categoriaProduto}" data-id="${produto.idProduto}" data-imagem="${produto.imagemProduto || ''}">
                <div class="produto-info">
                    <h3 class="produto-nome">${produto.nomeProduto}</h3>
                    <p class="produto-descricao">${produto.descricaoProduto}</p>
                    <p class="produto-preco">R$ ${produto.precoProduto.toFixed(2).replace('.', ',')}</p>
                    <div class="produto-acao">
                        <button class="btn-edicao">Editar</button>
                        <button class="btn-excluir">Excluir</button>
                    </div>
                    </div>
                    <img src="${API_URL}/uploads/${produto.imagemProduto}" alt="${produto.nomeProduto}" class="produto-imagem">
            </div>`;

        containerProdutos.innerHTML += divProduto;
    });
}
async function inicializar() {
    const listaProduto = await buscarProdutos();
    renderizarProdutos(listaProduto);
}
inicializar();

function preencherCampo(produtoEmEdicao, seletorOrigem, idDestino) {
    const campoDestino = document.querySelector(idDestino);
    const elementoOrigem = produtoEmEdicao.querySelector(seletorOrigem);
    campoDestino.value = elementoOrigem.textContent;
}

listaEdicao.addEventListener('click', async (acao) => {
    if (acao.target.tagName !== 'BUTTON') {
        return;
    }

    if (acao.target.classList.contains('btn-edicao')) {
        modalSobrePosto.classList.remove('oculto');

        produtoEmEdicao = acao.target.closest('.produto-editavel');

        preencherCampo(produtoEmEdicao, '.produto-nome', '#nomeProduto');
        preencherCampo(produtoEmEdicao, '.produto-descricao', '#descricao');

        let textoPreco = produtoEmEdicao.querySelector('.produto-preco');

        document.querySelector('#precoUnitario').value = textoPreco.textContent.replace('R$ ', '').replace(',', '.');
        document.querySelector('#categoriaProduto').value = produtoEmEdicao.dataset.categoria;
    }

    if (acao.target.classList.contains('btn-excluir')) {
        const produtoExcluir = acao.target.closest('.produto-editavel');
        const decisaousuario = confirm("Tem certeza?");

        try{
            if (decisaousuario) {
                const idProduto = produtoExcluir.dataset.id;
                const resposta = await fetch(`${API_URL}/produtos/${idProduto}`, {
                    method: 'DELETE'
                });
            
                if(resposta.ok){
                alert('Produto excluído com sucesso!');
                produtoExcluir.remove();
                }else{
                    alert('Erro ao excluir o produto. Tente novamente.');
                }
            }
        }catch (erro){
            alert("Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.");
        }

    }
});

editarForms.addEventListener('submit', async (acao) => {
    acao.preventDefault();
    const produtoId = produtoEmEdicao.dataset.id;

    let imagemFinal = produtoEmEdicao.dataset.imagem;

    const arquivoImagem = document.querySelector('#imagemProduto').files[0];
    if (arquivoImagem) {
        imagemFinal = await enviarImagem(arquivoImagem);
    }

    const dadosAtualizados = {
        nomeProduto: document.querySelector('#nomeProduto').value,
        descricaoProduto: document.querySelector('#descricao').value,
        precoProduto: parseFloat(document.querySelector('#precoUnitario').value),
        categoriaProduto: document.querySelector('#categoriaProduto').value,
        imagemProduto: imagemFinal
    };

    if(!dadosAtualizados.nomeProduto || dadosAtualizados.precoProduto <= 0 || !dadosAtualizados.categoriaProduto){
        alert('Preencha todos os campos corretamente!');
        return;
    }

    try{
        const formsAtualizado = await fetch(`${API_URL}/produtos/${produtoId}`, {
            method: 'PUT',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify(dadosAtualizados)
        });

        if (formsAtualizado.ok) {
            alert('Produto atualizado com sucesso!');
            editarForms.reset();
            modalSobrePosto.classList.add('oculto');
            inicializar();
        } else {
            alert('Erro ao atualizar o produto. Tente novamente.');
        }
    }catch (erro){
        alert("Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.");
    }
});

fecharModal.addEventListener('click', () => {
    modalSobrePosto.classList.add('oculto');
});

btnCancelarModal.addEventListener('click', () => {
    modalSobrePosto.classList.add('oculto');
});