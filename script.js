// Banco de dados inicial simulado
let produtos = [
    {
        id: 1,
        titulo: "Fone de Ouvido Bluetooth Cancelamento de Ruído",
        preco: 249.90,
        categoria: "Eletrônicos",
        condicao: "Novo",
        imagem: "https://unsplash.com"
    },
    {
        id: 2,
        titulo: "Cadeira Ergonômica Escritório Preta",
        preco: 580.00,
        categoria: "Casa",
        condicao: "Usado",
        imagem: "https://unsplash.com"
    },
    {
        id: 3,
        titulo: "Tênis Corrida Ultra Leve Esportivo",
        preco: 199.00,
        categoria: "Moda",
        condicao: "Novo",
        imagem: "https://unsplash.com"
    },
    {
        id: 4,
        titulo: "Bicicleta Mountain Bike Aro 29 Freio a Disco",
        preco: 1350.00,
        categoria: "Esportes",
        condicao: "Usado",
        imagem: "https://unsplash.com"
    }
];

let carrinho = [];
let categoriaAtual = "Todos";

// Formatar moeda para Real (R$)
function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Renderizar produtos na tela
function renderizarProdutos(lista) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    if (lista.length === 0) {
        grid.innerHTML = '<p>Nenhum produto encontrado.</p>';
        return;
    }

    lista.forEach(prod => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${prod.imagem}" alt="${prod.titulo}" class="product-img">
            <div class="product-info">
                <span class="badge">${prod.condicao} • ${prod.categoria}</span>
                <div class="product-price">${formatarMoeda(prod.preco)}</div>
                <div class="product-title">${prod.titulo}</div>
                <button class="btn-comprar" onclick="adicionarAoCarrinho(${prod.id})">Adicionar ao Carrinho</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Filtrar por texto e categoria
function filtrarProdutos() {
    const termo = document.getElementById('searchInput').value.toLowerCase();
    
    const filtrados = produtos.filter(prod => {
        const bateCategoria = categoriaAtual === "Todos" || prod.categoria === categoriaAtual;
        const bateTexto = prod.titulo.toLowerCase().includes(termo);
        return bateCategoria && bateTexto;
    });

    renderizarProdutos(filtrados);
}

// Filtrar ao clicar nos botões de categoria
function filtrarCategoria(categoria, botao) {
    categoriaAtual = categoria;
    
    document.querySelectorAll('.cat-btn').forEach(btn => btn.classList.remove('active'));
    botao.classList.add('active');
    
    document.getElementById('tituloSecao').innerText = categoria === "Todos" ? "Destaques do dia" : `Categoria: ${categoria}`;
    filtrarProdutos();
}

// Publicar novo anúncio
function adicionarProduto(event) {
    event.preventDefault();

    const titulo = document.getElementById('prodTitulo').value;
    const preco = parseFloat(document.getElementById('prodPreco').value);
    const categoria = document.getElementById('prodCategoria').value;
    const condicao = document.getElementById('prodCondicao').value;
    let imagem = document.getElementById('prodImagem').value;

    if (!imagem) {
        imagem = "https://unsplash.com";
    }

    const novoProduto = {
        id: Date.now(),
        titulo,
        preco,
        categoria,
        condicao,
        imagem
    };

    produtos.unshift(novoProduto); // Adiciona no início da lista
    renderizarProdutos(produtos);
    
    document.getElementById('formAnuncio').reset();
    fecharModalAnuncio();
    alert("Anúncio publicado com sucesso!");
}

// Funções do Carrinho
function adicionarAoCarrinho(id) {
    const produto = produtos.find(p => p.id === id);
    if (produto) {
        carrinho.push(produto);
        atualizarCarrinho();
    }
}

function atualizarCarrinho() {
    document.getElementById('cartCount').innerText = carrinho.length;
    const cartItemsDiv = document.getElementById('cartItems');
    const cartTotalSpan = document.getElementById('cartTotal');

    if (carrinho.length === 0) {
        cartItemsDiv.innerHTML = '<p>Seu carrinho está vazio.</p>';
        cartTotalSpan.innerText = '0,00';
        return;
    }

    cartItemsDiv.innerHTML = '';
    let total = 0;

    carrinho.forEach((item, index) => {
        total += item.preco;
        cartItemsDiv.innerHTML += `
            <div class="cart-item">
                <span>${item.titulo}</span>
                <strong>${formatarMoeda(item.preco)}</strong>
            </div>
        `;
    });

    cartTotalSpan.innerText = total.toLocaleString('pt-BR', { minimumFractionDigits: 2 });
}

function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Adicione produtos antes de finalizar!");
        return;
    }
    alert("Compra realizada com sucesso! Obrigado por usar o BazarLivre.");
    carrinho = [];
    atualizarCarrinho();
    fecharModalCarrinho();
}

// Controle dos Modais
function abrirModalAnuncio() {
    document.getElementById('modalAnuncio').style.display = 'flex';
}
function fecharModalAnuncio() {
    document.getElementById('modalAnuncio').style.display = 'none';
}
function abrirModalCarrinho() {
    document.getElementById('modalCarrinho').style.display = 'flex';
}
function fecharModalCarrinho() {
    document.getElementById('modalCarrinho').style.display = 'none';
}

// Buscar ao apertar Enter
document.getElementById('searchInput').addEventListener('keyup', function(e) {
    if (e.key === 'Enter') filtrarProdutos();
});

// Inicializar página
renderizarProdutos(produtos);
