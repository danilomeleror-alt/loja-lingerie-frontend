markdown

# ✨ Lingerie Rany — Front-end

Interface web responsiva desenvolvida em **HTML5**, **CSS3** e **JavaScript (ES6+)** para o e-commerce **Lingerie Rany**, conectada à API de autenticação e segurança em Node.js/TypeScript.

> 🚧 **Status do Projeto:** Em desenvolvimento ativo (Módulo 1: Telas de Autenticação, Cadastro Inteligente e Documentação Legal concluídos; Próxima etapa: Vitrine de Catálogo e Painel Administrativo).

---

## 🎯 Objetivo do Projeto

Construir uma experiência de usuário (UX/UI) sofisticada, fluida e intuitiva utilizando fundamentos puros da web, garantindo validação visual imediata para o cliente antes mesmo do envio dos dados ao servidor.

---

## 🎨 Funcionalidades Implementadas

- **Design Editorial e Responsivo (`index.html` e `css/style.css`):**
  - Layout em tela dividida (_Split Screen_) adaptado para desktop e dispositivos móveis.
  - Alternância instantânea entre as abas de **Entrar (Login)** e **Criar Conta (Cadastro)**.
- **Experiência Inteligente no Cadastro (`js/auth.js`):**
  - **Máscaras Dinâmicas:** Formatação automática de CPF (`000.000.000-00`), Telefone (`(00) 00000-0000`) e CEP (`00000-000`) durante a digitação.
  - **Medidor Visual de Senha Forte:** Indicadores em tempo real que validam mínimo de 8 caracteres, letra maiúscula, número e caractere especial.
  - **Preenchimento Automático via CEP:** Consulta integrada à API para preencher Rua, Bairro e Cidade/UF automaticamente, direcionando o foco para o número da residência.
- **Conformidade Jurídica (`termos.html`):**
  - Página dedicada com os Termos de Uso, Licença de Propriedade Intelectual e Política de Privacidade (LGPD), vinculada ao aceite obrigatório no cadastro.
- **Integração com API REST:**
  - Comunicação assíncrona via `fetch` com tratamento de erros amigável e armazenamento seguro do Token JWT no navegador (`localStorage`).

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** — Estruturação semântica das páginas.
- **CSS3** — Estilização avançada com variáveis CSS, Grid Layout, Flexbox e animações suaves.
- **JavaScript (ES6+)** — Manipulação de DOM, máscaras, validações em tempo real e consumo de API via `Fetch API`.

---

## ⚙️ Como Rodar o Projeto Localmente

1. Clone o repositório:
   ```bash
   git clone <URL_DO_SEU_REPOSITORIO_FRONTEND>
   ```
2. Abra a pasta `loja-lingerie-frontend` no **VS Code**.
3. Certifique-se de que o **Back-end** esteja rodando em `http://localhost:3000`.
4. Abra o arquivo `index.html` utilizando a extensão **Live Server** (porta padrão `http://127.0.0.1:5500`).

---

## 🗺️ Próximos Passos (Roadmap)

- [x] Tela de Login e Cadastro com alternância de abas
- [x] Máscaras de entrada, medidor de senha forte e busca de CEP automática
- [x] Página de Termos de Uso e LGPD
- [ ] Vitrine do Catálogo de Produtos (`catalogo.html`)
- [ ] Painel exclusivo de gerenciamento de peças (visível apenas para Admin)
