const API_URL = 'http://localhost:3000/produtos';
const IMAGEM_PADRAO = 'https://placehold.co';

const token = localStorage.getItem('dan_token');
const usuarioSalvo = localStorage.getItem('danilo_usuario');
const usuarioLogado = usuarioSalvo ? JSON.parse(usuarioSalvo) : null;
const ehAdmin = usuarioLogado && usuarioLogado.cargo === 'admin';

let todosProdutos = [];

// Configura barra superior conforme login
const btnNovoProduto = document.getElementById('btn-novo-produto');
const linkLogin = document.getElementById('link-login');
const btnSair = document.getElementById('btn-sair');
const boasVindas = document.getElementById('boas-vindas');

if (token && usuarioLogado) {
  linkLogin.classList.add('hidden');
  btnSair.classList.remove('hidden');
  boasVindas.textContent = `Olá, ${usuarioLogado.nome}`;
  if (ehAdmin) {
    btnNovoProduto.classList.remove('hidden');
  }
}

btnSair.addEventListener('click', () => {
  localStorage.removeItem('dan_token');
  localStorage.removeItem('danilo_usuario');
  window.location.reload();
});

// Renderiza os cards com animação em cascata
function renderizarProdutos(lista) {
  const grade = document.getElementById('grade-produtos');

  if (!lista.length) {
    grade.innerHTML = '<p>Nenhuma peça encontrada nesta categoria.</p>';
    return;
  }

  grade.innerHTML = lista.map((prod, index) => `
    <article class="card-produto" style="animation-delay: ${index * 0.08}s">
      <div class="img-wrapper">
        <img src="${prod.imagem_url || IMAGEM_PADRAO}" alt="${prod.nome}" />
      </div>
      <div class="card-info">
        <span class="badge-categoria">${prod.categoria}</span>
        <h3>${prod.nome}</h3>
        <p class="detalhes">Tamanhos: ${prod.tamanhos} ${prod.cor ? `| Cor: ${prod.cor}` : ''}</p>
        <p class="preco">R$ ${Number(prod.preco).toFixed(2).replace('.', ',')}</p>
        <button class="btn-comprar" onclick="adicionarCarrinho(${prod.id})">Adicionar à Sacola</button>

        ${ehAdmin ? `
          <div class="acoes-admin">
            <button class="btn-editar" onclick='abrirEdicao(${JSON.stringify(prod)})'>Editar</button>
            <button class="btn-excluir" onclick="excluirProduto(${prod.id})">Excluir</button>
          </div>
        ` : ''}
      </div>
    </article>
  `).join('');
}

// Carrega produtos da API
async function carregarProdutos() {
  const grade = document.getElementById('grade-produtos');
  try {
    const resposta = await fetch(API_URL);
    todosProdutos = await resposta.json();
    renderizarProdutos(todosProdutos);
  } catch (erro) {
    console.error('Erro ao carregar catálogo:', erro);
    grade.innerHTML = '<p>Erro ao conectar com o servidor. Verifique se o Back-end está rodando.</p>';
  }
}

// Lógica dos botões de filtro por categoria
document.querySelectorAll('.btn-filtro').forEach((botao) => {
  botao.addEventListener('click', () => {
    document.querySelectorAll('.btn-filtro').forEach((b) => b.classList.remove('ativo'));
    botao.classList.add('ativo');

    const categoria = botao.dataset.categoria;
    if (categoria === 'Todas') {
      renderizarProdutos(todosProdutos);
    } else {
      const filtrados = todosProdutos.filter((p) => p.categoria === categoria);
      renderizarProdutos(filtrados);
    }
  });
});

// Controle do Modal (Criar / Editar)
const modal = document.getElementById('modal-produto');
const form = document.getElementById('form-produto');

btnNovoProduto.addEventListener('click', () => {
  form.reset();
  document.getElementById('produto-id').value = '';
  document.getElementById('modal-titulo').textContent = 'Cadastrar Novo Produto';
  modal.classList.remove('hidden');
});

document.getElementById('fechar-modal').addEventListener('click', () => {
  modal.classList.add('hidden');
});

window.abrirEdicao = (prod) => {
  document.getElementById('produto-id').value = prod.id;
  document.getElementById('nome').value = prod.nome;
  document.getElementById('preco').value = prod.preco;
  document.getElementById('estoque').value = prod.estoque;
  document.getElementById('categoria').value = prod.categoria;
  document.getElementById('tamanhos').value = prod.tamanhos;
  document.getElementById('cor').value = prod.cor || '';
  document.getElementById('imagem_url').value = prod.imagem_url || '';
  document.getElementById('descricao').value = prod.descricao || '';

  document.getElementById('modal-titulo').textContent = 'Editar Produto';
  modal.classList.remove('hidden');
};

// Enviar formulário (POST ou PUT)
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('produto-id').value;

  const dados = {
    nome: document.getElementById('nome').value,
    preco: document.getElementById('preco').value,
    estoque: document.getElementById('estoque').value,
    categoria: document.getElementById('categoria').value,
    tamanhos: document.getElementById('tamanhos').value,
    cor: document.getElementById('cor').value,
    imagem_url: document.getElementById('imagem_url').value,
    descricao: document.getElementById('descricao').value,
  };

  const url = id ? `${API_URL}/${id}` : API_URL;
  const metodo = id ? 'PUT' : 'POST';

  try {
    const resposta = await fetch(url, {
      method: metodo,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(dados)
    });

    const resultado = await resposta.json();

    if (!resposta.ok) {
      alert(resultado.erro || 'Erro ao salvar produto.');
      return;
    }

    alert(resultado.mensagem);
    modal.classList.add('hidden');
    carregarProdutos();
  } catch (erro) {
    console.error('Erro na requisição:', erro);
    alert('Falha de comunicação com o servidor.');
  }
});

// Excluir produto (DELETE)
window.excluirProduto = async (id) => {
  if (!confirm('Deseja realmente remover este produto do catálogo?')) return;

  try {
    const resposta = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    const resultado = await resposta.json();
    if (!resposta.ok) {
      alert(resultado.erro || 'Erro ao excluir produto.');
      return;
    }

    alert(resultado.mensagem);
    carregarProdutos();
  } catch (erro) {
    console.error('Erro ao excluir:', erro);
  }
};

window.adicionarCarrinho = (id) => {
  alert(`Produto #${id} selecionado! Na próxima etapa construiremos a sacola de compras.`);
};

carregarProdutos();
