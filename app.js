// js/app.js

// URL da API MockAPI (trocar pela URL do seu recurso "produtos")
const urlApi = "https://senacteste.free.beeceptor.com/produtos";

// Lista de produtos carregados da API
let listaProdutos = [];

// Carrega produtos ao abrir a página (body onload)
async function carregarProdutos() {
  try {
    const resposta = await fetch(urlApi);
    if (!resposta.ok) {
      throw new Error("Erro ao buscar produtos na API");
    }

    listaProdutos = await resposta.json();
    preencherTabela(listaProdutos);
  } catch (erro) {
    console.error(erro);
    mostrarMensagem("Erro ao carregar produtos. Tente novamente mais tarde.", "danger");
  }
}

// Salvar novo produto (chamado pelo botão "Salvar produto")
async function salvarProduto() {
  const nome = document.getElementById("campo-nome").value.trim();
  const preco = parseFloat(document.getElementById("campo-preco").value);
  const categoria = document.getElementById("campo-categoria").value.trim();
  const descricao = document.getElementById("campo-descricao").value.trim();

  // Validação simples
  if (!nome || isNaN(preco) || !categoria) {
    mostrarMensagem("Preencha pelo menos nome, preço e categoria.", "warning");
    return;
  }

  const novoProduto = { nome, preco, categoria, descricao };

  try {
    const resposta = await fetch(urlApi, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novoProduto)
    });

    if (!resposta.ok) {
      throw new Error("Erro ao salvar produto na API");
    }

    const produtoCriado = await resposta.json();

    // Atualiza lista em memória
    listaProdutos.push(produtoCriado);
    preencherTabela(listaProdutos);

    // Limpa campos
    document.getElementById("campo-nome").value = "";
    document.getElementById("campo-preco").value = "";
    document.getElementById("campo-categoria").value = "";
    document.getElementById("campo-descricao").value = "";

    mostrarMensagem("Produto cadastrado com sucesso!", "success");

  } catch (erro) {
    console.error(erro);
    mostrarMensagem("Ocorreu um erro ao salvar o produto.", "danger");
  }
}

// Atualiza a tabela com a lista recebida
function preencherTabela(lista) {
  const corpo = document.getElementById("tabela-corpo");
  corpo.innerHTML = "";

  if (!lista || lista.length === 0) {
    corpo.innerHTML = `
      <tr>
        <td colspan="4" class="text-center">Nenhum produto cadastrado.</td>
      </tr>
    `;
    return;
  }

  lista.forEach(prod => {
    corpo.innerHTML += `
      <tr>
        <td>${prod.nome}</td>
        <td>R$ ${Number(prod.preco).toFixed(2)}</td>
        <td>${prod.categoria}</td>
        <td>${prod.descricao || "-"}</td>
      </tr>
    `;
  });
}

// Filtra produtos pelo nome (input de busca)
function filtrarProdutos() {
  const termo = document.getElementById("campo-busca").value.toLowerCase();

  const filtrados = listaProdutos.filter(p =>
    p.nome.toLowerCase().includes(termo)
  );

  preencherTabela(filtrados);
}

// Mostra mensagem de feedback usando alert do Bootstrap
function mostrarMensagem(texto, tipo) {
  // tipo: 'success', 'danger', 'warning', 'info'...
  document.getElementById("mensagem").innerHTML =
    `<div class="alert alert-${tipo}" role="alert">${texto}</div>`;

  setTimeout(() => {
    document.getElementById("mensagem").innerHTML = "";
  }, 3000);
}
