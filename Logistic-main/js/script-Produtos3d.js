document.addEventListener('DOMContentLoaded', () => {

    // PEGA O HASH DA URL
    const hash = window.location.hash.slice(1);

    // TODOS OS PRODUTOS
    const produtos = document.querySelectorAll('.produto-card');

    // ESCONDE TODOS
    produtos.forEach(produto => {
        produto.style.display = 'none';
    });

    // PROCURA O PRODUTO
    let produtoSelecionado = document.getElementById(hash);

    // FALLBACK
    if (!produtoSelecionado) {
        produtoSelecionado = document.querySelector('.produto-card');
    }

    // MOSTRA O SELECIONADO
    if (produtoSelecionado) {
        produtoSelecionado.style.display = 'flex';
    }

});
