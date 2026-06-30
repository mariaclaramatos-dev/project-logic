/* ==================================================
   NAVEGAÇÃO ENTRE PÁGINAS
================================================== */
function mostrarPagina(id, botao) {
    document.querySelectorAll(".pagina").forEach(pagina => pagina.classList.remove("pagina-ativa"));
    const paginaSelecionada = document.getElementById(id);
    if (paginaSelecionada) paginaSelecionada.classList.add("pagina-ativa");
    document.querySelectorAll(".botao-menu").forEach(btn => btn.classList.remove("active"));
    if (botao) botao.classList.add("active");
}

/* ==================================================
   TOAST E MÁSCARAS
================================================== */
function mostrarToast(mensagem = "Operação realizada!") {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = mensagem;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3000);
}

function formatarMoeda(campo) {
    let valor = campo.value.replace(/\D/g, "");
    if (!valor) { campo.value = ""; return; }
    valor = Number(valor) / 100;
    campo.value = valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function limparFormulario(formulario) {
    formulario.reset();
    const campoMoeda = formulario.querySelector(".campo-moeda");
    if (campoMoeda) campoMoeda.value = "";
}

function logout() {
    if (confirm("Deseja realmente sair?")) {
        localStorage.removeItem("usuario");
        window.location.href = "Login.html";
    }
}

/* ==================================================
   INICIALIZAÇÃO GERAL
================================================== */
document.addEventListener("DOMContentLoaded", () => {

    /* 1. IDENTIDADE DO USUÁRIO */
    const nomeUsuarioLogado = localStorage.getItem("usuario");
    const elementoNomeUsuario = document.getElementById("nome-usuario-logado");
    if (elementoNomeUsuario && nomeUsuarioLogado) elementoNomeUsuario.textContent = nomeUsuarioLogado;

    /* 2. MÁSCARA MONETÁRIA */
    document.querySelectorAll(".campo-moeda").forEach(campo => {
        campo.addEventListener("input", function() { formatarMoeda(this); });
    });

    /* 3. LÓGICA DE VENDAS (DROPDOWNS + CÁLCULO) */
    const selectProduto = document.getElementById("venda-produto");
    const selectCliente = document.getElementById("venda-cliente");
    const inputQuantidade = document.getElementById("venda-quantidade");
    const inputValorTotal = document.getElementById("venda-valor");

    function limparMoeda(valorFormatado) {
        if (!valorFormatado) return 0.0;
        return parseFloat(valorFormatado.replace("R$", "").replace(/\./g, "").replace(",", ".").trim()) || 0;
    }

    // Carregar Dropdowns do Banco Local
    if (selectProduto && selectCliente) {
        // Carregar Produtos
        fetch("http://localhost:8080/produtos")
            .then(res => res.json())
            .then(produtos => {
                selectProduto.innerHTML = '<option value="">Selecione um produto</option>';
                produtos.forEach(p => {
                    const opt = document.createElement("option");
                    opt.value = p.nome;
                    opt.textContent = `${p.nome} (Estoque: ${p.quantidade})`;
                    opt.dataset.preco = p.preco;
                    selectProduto.appendChild(opt);
                });
            });

        // Carregar Clientes
        fetch("http://localhost:8080/clientes")
            .then(res => res.json())
            .then(clientes => {
                selectCliente.innerHTML = '<option value="">Selecione um cliente</option>';
                clientes.forEach(c => {
                    const opt = document.createElement("option");
                    opt.value = c.nome;
                    opt.textContent = c.nome;
                    selectCliente.appendChild(opt);
                });
            });

        // Cálculo Automático
        function calcularTotal() {
            const opt = selectProduto.options[selectProduto.selectedIndex];
            const qtd = parseInt(inputQuantidade.value) || 0;
            if (opt && opt.dataset.preco) {
                const total = parseFloat(opt.dataset.preco) * qtd;
                inputValorTotal.value = total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
            } else {
                inputValorTotal.value = "R$ 0,00";
            }
        }
        selectProduto.addEventListener("change", calcularTotal);
        inputQuantidade.addEventListener("input", calcularTotal);
    }

    /* 4. SUBMIT DOS FORMULÁRIOS */
    document.querySelectorAll(".card-cadastro, .form-venda").forEach(formulario => {
        formulario.addEventListener("submit", function(evento) {
            evento.preventDefault();
            
            let url = "";
            let dados = {};

            if (this.id === "form-usuario-sistema") {
                url = "http://localhost:8080/users";
                dados = { name: document.getElementById("usuario-nome").value, email: document.getElementById("usuario-email").value, password: document.getElementById("usuario-senha").value };
            } else if (this.querySelector("#produto-nome")) {
                url = "http://localhost:8080/produtos";
                dados = { nome: document.getElementById("produto-nome").value, preco: limparMoeda(document.getElementById("produto-preco").value), quantidade: parseInt(document.getElementById("produto-quantidade").value) };
            } else if (this.querySelector("#cliente-nome")) {
                url = "http://localhost:8080/clientes";
                dados = { nome: document.getElementById("cliente-nome").value, email: document.getElementById("cliente-email").value, telefone: document.getElementById("cliente-telefone").value, documento: document.getElementById("cliente-documento").value };
            } else if (this.querySelector("#fornecedor-nome")) {
                url = "http://localhost:8080/fornecedores";
                dados = { nome: document.getElementById("fornecedor-nome").value, email: document.getElementById("fornecedor-email").value, telefone: document.getElementById("fornecedor-telefone").value, documento: document.getElementById("fornecedor-documento").value };
            } else if (this.classList.contains("form-venda")) {
                url = "http://localhost:8080/vendas";
                dados = { cliente: selectCliente.value, produto: selectProduto.value, quantidade: parseInt(inputQuantidade.value), valorTotal: limparMoeda(inputValorTotal.value) };
            }

            if (url) {
                fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(dados) })
                    .then(res => { 
                        if(res.ok) { 
                            mostrarToast("Sucesso!"); 
                            limparFormulario(this); 
                            if (url === "http://localhost:8080/vendas" || url === "http://localhost:8080/clientes") {
                                atualizarDashboard();
                            }
                        } else mostrarToast("Erro!"); 
                    })
                    .catch(() => mostrarToast("Falha na conexão."));
            }
        });
    });

    /* 5. ESTOQUE INTELIGENTE */
    const corpoEstoque = document.getElementById("corpo-tabela-estoque");
    if (corpoEstoque) {
        fetch("http://localhost:8080/produtos")
            .then(res => res.json())
            .then(produtos => {
                corpoEstoque.innerHTML = "";
                produtos.forEach(p => {
                    const status = p.quantidade < 5 ? 
                        '<span class="status-venda" style="background:#ef4444; color:#fff;">Baixo</span>' : 
                        '<span class="status-venda" style="background:#22c55e; color:#fff;">Ok</span>';
                    const linha = document.createElement("div");
                    linha.className = "linha-tabela";
                    linha.innerHTML = `<span>${p.nome}</span><span>${p.quantidade} unidades</span><span>${p.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</span><span>${status}</span>`;
                    corpoEstoque.appendChild(linha);
                });
            });
    }

    /* 6. LOGIN */
    const formLogin = document.getElementById("form-login");
    if (formLogin) {
        formLogin.addEventListener("submit", function(e) {
            e.preventDefault();
            const email = document.getElementById("usuario").value.trim();
            const senha = document.getElementById("senha").value.trim();
            fetch("http://localhost:8080/users")
                .then(res => res.json())
                .then(users => {
                    const user = users.find(u => u.email === email && u.password === senha);
                    if (user) { localStorage.setItem("usuario", user.name); window.location.href = "Home.html"; }
                    else alert("Acesso negado.");
                });
        });
    }

    /* ==================================================
       7. DASHBOARD DE DECISÃO (BUSINESS INTELLIGENCE)
    ================================================== */
    function atualizarDashboard() {
        const kpiFaturamento = document.getElementById("kpi-faturamento");
        const kpiPedidos = document.getElementById("kpi-pedidos");
        const kpiClientes = document.getElementById("kpi-clientes");
        const listaUltimasVendas = document.getElementById("lista-ultimas-vendas");

        // 1. Buscar Vendas, Calcular Faturamento e Preencher Tabela
        fetch("http://localhost:8080/vendas")
            .then(res => res.json())
            .then(vendas => {
                // Cálculo de Faturamento e Quantidade
                const faturamentoTotal = vendas.reduce((acumulador, venda) => acumulador + venda.valorTotal, 0);
                const totalPedidos = vendas.length;

                if (kpiFaturamento) kpiFaturamento.textContent = faturamentoTotal.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
                if (kpiPedidos) kpiPedidos.textContent = totalPedidos;

                // Preencher a Tabela de Últimas Vendas
                if (listaUltimasVendas) {
                    listaUltimasVendas.innerHTML = ""; 
                    
                    // Inverte a lista (mais novas primeiro) e pega as 3 últimas
                    const ultimas3 = vendas.reverse().slice(0, 3);
                    
                    if (ultimas3.length === 0) {
                        listaUltimasVendas.innerHTML = '<div class="linha-tabela"><span>Nenhuma venda registrada ainda.</span></div>';
                    }

                    ultimas3.forEach(venda => {
                        const valorFormatado = venda.valorTotal.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
                        
                        const linha = document.createElement("div");
                        linha.className = "linha-tabela"; 
                        
                        linha.innerHTML = `
                            <span>#${venda.id}</span>
                            <span>${venda.cliente}</span>
                            <span class="status-venda" style="background: rgba(34, 197, 94, 0.2); color: #22c55e;">Aprovado</span>
                            <span>${valorFormatado}</span>
                        `;
                        listaUltimasVendas.appendChild(linha);
                    });
                }
            })
            .catch(err => console.error("Erro ao carregar vendas:", err));

        // 2. Buscar Clientes Ativos
        fetch("http://localhost:8080/clientes")
            .then(res => res.json())
            .then(clientes => {
                if (kpiClientes) kpiClientes.textContent = clientes.length;
            })
            .catch(err => console.error("Erro ao carregar clientes:", err));
    }

    // Aciona a busca de dados ao carregar a página
    atualizarDashboard();

});