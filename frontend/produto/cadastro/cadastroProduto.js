const forms = document.querySelector("#formulario");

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

forms.addEventListener("submit", async (event) => {
    event.preventDefault();

    const produto = {
        nomeProduto: document.querySelector("#nomeProduto").value,
        precoProduto: parseFloat(document.querySelector("#precoUnitario").value),
        categoriaProduto: document.querySelector("#categoriaProduto").value,
        descricaoProduto: document.querySelector("#descricao").value,
        imagemProduto: null
    };

    if (!produto.nomeProduto || produto.precoProduto <= 0 || !produto.categoriaProduto) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    const arquivoImagem = document.querySelector("#imagemProduto").files[0];

    if (arquivoImagem) {
        produto.imagemProduto = await enviarImagem(arquivoImagem);
    }

    try {
        const resposta = await fetch(`${API_URL}/produtos`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(produto)
        });

        const dados = await resposta.json();

        if (resposta.ok) {
            alert("Produto cadastrado com sucesso!");
            forms.reset();
        } else {
            alert("Erro ao cadastrar o produto. Tente novamente.");
        }
    }catch (erro) {
        alert("Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.");
    }
});