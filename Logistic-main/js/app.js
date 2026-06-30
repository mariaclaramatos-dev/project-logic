const app = document.getElementById("app");

const state = {
    screen: "home",
    search: "",
    category: "Todos"
};

const products = [
    {
        id: "rtx4090",
        name: "RTX 4090",
        store: "Pichau",
        category: "Placas",
        price: "R$ 12.499,90",
        rating: "4.9",
        delivery: "Entrega rápida",
        tag: "Mais buscada"
    },
    {
        id: "rtx5090",
        name: "RTX 5090",
        store: "Kabum",
        category: "Placas",
        price: "R$ 18.999,90",
        rating: "5.0",
        delivery: "Produto premium",
        tag: "Novo"
    },
    {
        id: "produto3",
        name: "Setup Gamer 3D",
        store: "Marketplace",
        category: "Setups",
        price: "Sob consulta",
        rating: "4.7",
        delivery: "Visualização 3D",
        tag: "Destaque"
    }
];

const categories = ["Todos", "Placas", "Setups", "Ofertas"];

function navigate(to) {
    const current = document.querySelector(".screen");

    if (current) {
        current.classList.add("exit-left");

        setTimeout(() => {
            state.screen = to;
            render();
        }, 220);
    } else {
        state.screen = to;
        render();
    }
}

function updateSearch(value) {
    state.search = value;
}

function setCategory(category) {
    state.category = category;
    render();
}

function openProduct(id) {
    window.location.href = `./Produtos3D.html#${id}`;
}

function getFilteredProducts() {
    const search = state.search.toLowerCase().trim();

    return products.filter(product => {
        const matchSearch =
            product.name.toLowerCase().includes(search) ||
            product.store.toLowerCase().includes(search) ||
            product.category.toLowerCase().includes(search);

        const matchCategory =
            state.category === "Todos" ||
            product.category === state.category ||
            state.category === "Ofertas";

        return matchSearch && matchCategory;
    });
}

function render() {
    if (!app) return;

    if (state.screen === "home") {
        app.innerHTML = Home();
    }

    if (state.screen === "results") {
        app.innerHTML = Results();
    }

    requestAnimationFrame(() => {
        const screen = document.querySelector(".screen");
        if (screen) screen.classList.add("active");
    });
}

function Home() {
    return `
        <main class="screen home-screen">

            <section class="phone-shell">

                <header class="app-header">
                    <div>
                        <span class="eyebrow">Bem-vindo ao</span>
                        <h1>Busquei</h1>
                    </div>

                    <button class="icon-button" type="button" aria-label="Perfil">
                        MS
                    </button>
                </header>

                <section class="hero-card">
                    <div class="hero-content">
                        <span class="badge">Novo visual</span>
                        <h2>Encontre produtos com mais facilidade.</h2>
                        <p>Pesquise, e abra o modelo selecionado em uma tela de destaque.</p>
                    </div>
                
                </section>

                <section class="search-card">
                    <label for="search-input">Buscar produto</label>

                    <div class="search-box">
                        <span>⌕</span>
                        <input
                            id="search-input"
                            type="text"
                            placeholder="RTX, setup, loja..."
                            value="${state.search}"
                            oninput="updateSearch(this.value)"
                        />
                    </div>

                    <button class="primary-button" type="button" onclick="navigate('results')">
                        Pesquisar produto
                    </button>
                </section>
            

            </section>

        </main>
    `;
}

function Results() {
    const filteredProducts = getFilteredProducts();

    return `
        <main class="screen results-screen">

            <section class="phone-shell results-shell">

                <header class="results-header">
                    <button class="back-button" type="button" onclick="navigate('home')">
                        ←
                    </button>

                    <div>
                        <span class="eyebrow">Resultados</span>
                        <h1>${filteredProducts.length} encontrados</h1>
                    </div>
                </header>

                <section class="search-box compact">
                    <span>⌕</span>
                    <input
                        type="text"
                        placeholder="Filtrar resultados"
                        value="${state.search}"
                        oninput="updateSearch(this.value); render()"
                    />
                </section>

                <section class="category-row">
                    ${categories.map(category => `
                        <button
                            type="button"
                            class="category-pill ${state.category === category ? "active" : ""}"
                            onclick="setCategory('${category}')"
                        >
                            ${category}
                        </button>
                    `).join("")}
                </section>

                <section class="results-list">
                    ${filteredProducts.length
                        ? filteredProducts.map(ProductCard).join("")
                        : EmptyState()
                    }
                </section>

                <nav class="bottom-nav">
                    <button type="button" onclick="navigate('home')">
                        <span>⌂</span>
                        Início
                    </button>
                    <button class="active" type="button">
                        <span>▣</span>
                        Produtos
                    </button>
                    <button type="button" onclick="alert('Favoritos em desenvolvimento')">
                        <span>♡</span>
                        Favoritos
                    </button>
                </nav>

            </section>

        </main>
    `;
}

function ProductCard(product) {
    return `
        <article class="product-card" onclick="openProduct('${product.id}')">
            <div class="product-thumb">
                <span>${product.name.replace("RTX ", "")}</span>
            </div>

            <div class="product-info">
                <div class="product-topline">
                    <span>${product.tag}</span>
                    <small>★ ${product.rating}</small>
                </div>

                <h3>${product.name}</h3>
                <p>${product.store} • ${product.delivery}</p>

                <div class="product-footer">
                    <strong>${product.price}</strong>
                    <button type="button" onclick="event.stopPropagation(); openProduct('${product.id}')">
                        Ver 3D
                    </button>
                </div>
            </div>
        </article>
    `;
}

function EmptyState() {
    return `
        <section class="empty-state">
            <div>⌕</div>
            <h3>Nenhum produto encontrado</h3>
            <p>Tente buscar por RTX, placa ou setup.</p>
        </section>
    `;
}

render();
