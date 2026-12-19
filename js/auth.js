const API_URL = 'http://localhost:3000/auth';

// Elementos de Abas e Formulários
const tabLogin = document.getElementById('tab-login');
const tabCadastro = document.getElementById('tab-cadastro');
const formLogin = document.getElementById('form-login');
const formCadastro = document.getElementById('form-cadastro');
const feedbackBox = document.getElementById('feedback-box');

// Função para exibir alertas na tela
function mostrarFeedback(mensagem, tipo = 'error') {
  feedbackBox.textContent = mensagem;
  feedbackBox.className = `feedback-box ${tipo}`;
  feedbackBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function limparFeedback() {
  feedbackBox.className = 'feedback-box hidden';
  feedbackBox.textContent = '';
}

// Alternar entre Entrar e Criar Conta
tabLogin.addEventListener('click', () => {
  tabLogin.classList.add('active');
  tabCadastro.classList.remove('active');
  formLogin.classList.add('active');
  formCadastro.classList.remove('active');
  limparFeedback();
});

tabCadastro.addEventListener('click', () => {
  tabCadastro.classList.add('active');
  tabLogin.classList.remove('active');
  formCadastro.classList.add('active');
  formLogin.classList.remove('active');
  limparFeedback();
});

// ==========================================
// 1. MÁSCARAS DE CPF, TELEFONE E CEP
// ==========================================
const inputCpf = document.getElementById('cad-cpf');
inputCpf.addEventListener('input', (e) => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 11);
  v = v.replace(/(\d{3})(\d)/, '$1.$2');
  v = v.replace(/(\d{3})(\d)/, '$1.$2');
  v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  e.target.value = v;
});

const inputTel = document.getElementById('cad-telefone');
inputTel.addEventListener('input', (e) => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 11);
  v = v.replace(/^(\d{2})(\d)/g, '($1) $2');
  v = v.replace(/(\d)(\d{4})$/, '$1-$2');
  e.target.value = v;
});

// ==========================================
// 2. MEDIDOR DE SENHA FORTE EM TEMPO REAL
// ==========================================
const inputSenha = document.getElementById('cad-senha');
const ruleLength = document.getElementById('rule-length');
const ruleUpper = document.getElementById('rule-upper');
const ruleNumber = document.getElementById('rule-number');
const ruleSpecial = document.getElementById('rule-special');

inputSenha.addEventListener('input', (e) => {
  const senha = e.target.value;

  ruleLength.classList.toggle('valid', senha.length >= 8);
  ruleUpper.classList.toggle('valid', /[A-Z]/.test(senha));
  ruleNumber.classList.toggle('valid', /[0-9]/.test(senha));
  ruleSpecial.classList.toggle('valid', /[^A-Za-z0-9]/.test(senha));
});

// ==========================================
// 3. BUSCA AUTOMÁTICA DE RUA PELO CEP
// ==========================================
const inputCep = document.getElementById('cad-cep');
const cepStatus = document.getElementById('cep-status');
const inputRua = document.getElementById('cad-rua');
const inputBairro = document.getElementById('cad-bairro');
const inputCidade = document.getElementById('cad-cidade');
const inputNumero = document.getElementById('cad-numero');

inputCep.addEventListener('input', async (e) => {
  let cepLimpo = e.target.value.replace(/\D/g, '').slice(0, 8);
  e.target.value = cepLimpo.replace(/^(\d{5})(\d)/, '$1-$2');

  if (cepLimpo.length === 8) {
    cepStatus.textContent = 'Buscando...';
    try {
      const resposta = await fetch(`${API_URL}/cep/${cepLimpo}`);
      const dados = await resposta.json();

      if (!resposta.ok) {
        cepStatus.textContent = 'Não encontrado';
        inputRua.value = '';
        inputBairro.value = '';
        inputCidade.value = '';
        return;
      }

      cepStatus.textContent = '✓';
      inputRua.value = dados.rua;
      inputBairro.value = dados.bairro;
      inputCidade.value = `${dados.cidade} / ${dados.estado}`;
      inputNumero.focus();
    } catch {
      cepStatus.textContent = 'Erro ao buscar';
    }
  } else {
    cepStatus.textContent = '';
  }
});

// ==========================================
// 4. ENVIO DO FORMULÁRIO DE CADASTRO
// ==========================================
formCadastro.addEventListener('submit', async (e) => {
  e.preventDefault();
  limparFeedback();

  const payload = {
    nome: document.getElementById('cad-nome').value.trim(),
    data_nascimento: document.getElementById('cad-nascimento').value,
    cpf: inputCpf.value,
    telefone: inputTel.value,
    email: document.getElementById('cad-email').value.trim(),
    confirmar_email: document.getElementById('cad-confirmar-email').value.trim(),
    senha: inputSenha.value,
    confirmar_senha: document.getElementById('cad-confirmar-senha').value,
    cep: inputCep.value,
    numero: inputNumero.value.trim(),
    complemento: document.getElementById('cad-complemento').value.trim(),
    aceitou_termos: document.getElementById('cad-termos').checked,
  };

  try {
    const resposta = await fetch(`${API_URL}/cadastro`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      const msgErro = dados.detalhes?.[0]?.mensagem || dados.erro || 'Erro ao cadastrar.';
      mostrarFeedback(msgErro, 'error');
      return;
    }

    mostrarFeedback('Conta criada com sucesso! Agora você já pode entrar.', 'success');
    formCadastro.reset();
    document.querySelectorAll('.password-rules li').forEach((li) => li.classList.remove('valid'));

    setTimeout(() => {
      tabLogin.click();
      mostrarFeedback('Cadastro concluído! Faça login com seu e-mail e senha.', 'success');
    }, 1500);
  } catch {
    mostrarFeedback('Não foi possível conectar ao servidor. Verifique se o Back-end está ligado.', 'error');
  }
});

// ==========================================
// 5. ENVIO DO FORMULÁRIO DE LOGIN
// ==========================================
formLogin.addEventListener('submit', async (e) => {
  e.preventDefault();
  limparFeedback();

  const email = document.getElementById('login-email').value.trim();
  const senha = document.getElementById('login-senha').value;

  try {
    const resposta = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, senha }),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      mostrarFeedback(dados.erro || 'E-mail ou senha inválidos.', 'error');
      return;
    }

    // Guarda o Token JWT e os dados básicos do usuário no navegador
    localStorage.setItem('dan_token', dados.token);
    localStorage.setItem('danilo_usuario', JSON.stringify(dados.usuario));

    mostrarFeedback(`Bem-vindo(a), ${dados.usuario.nome}! Redirecionando para o catálogo...`, 'success');

    setTimeout(() => {
      window.location.href = 'catalogo.html';
    }, 1200);
  } catch {
    mostrarFeedback('Erro de conexão com o servidor.', 'error');
  }
});
