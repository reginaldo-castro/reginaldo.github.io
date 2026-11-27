# 🚀 Portfolio - Reginaldo Castro

![Licença](https://img.shields.io/badge/license-MIT-6c5ce7)
![Versão](https://img.shields.io/badge/version-2.1.0-b6a4ff)
![Status](https://img.shields.io/badge/status-online-success)

Este repositório contém o código-fonte do meu portfólio profissional. O projeto foi desenvolvido para apresentar minha atuação como **Software Engineer**, com foco em desenvolvimento **Full Stack** e integração de modelos de **Inteligência Artificial (NLP/BERT)**.

🔗 **Link para o site:** [https://reginaldo-castro.github.io/](https://reginaldo-castro.github.io/)

---

## 🛠️ Stack Tecnológica

Para manter o site leve e simples de publicar no GitHub Pages, utilizei:

- **Core:** HTML5, CSS3 moderno (Grid/Flexbox) e JavaScript (ES6+).
- **Animações:** GSAP 3 para a entrada da página inicial, respeitando a preferência por movimento reduzido.
- **Ícones:** Font Awesome via CDN.
- **Tipografia:** DM Sans e Manrope (Google Fonts).
- **Serviços:** Formspree para processamento de formulários.
- **Hospedagem:** GitHub Pages.

---

## 🌟 Destaques do Projeto

### 🧠 Foco em IA e Engenharia
Diferente de portfólios comuns, este projeto destaca pesquisas de **Pós-Graduação em Machine Learning**, especificamente o uso de modelos **BERT** para análise de sentimentos, unindo a engenharia de software tradicional ao estado da arte da IA.

### 📱 Responsividade & UX
- Menu mobile customizado (drawer lateral).
- Timeline de trajetória profissional adaptável para dispositivos móveis.
- Design responsivo com foco em legibilidade, navegação por teclado e suporte a movimento reduzido.
- Páginas de projetos e trajetória profissional com identidade visual consistente.

### ⚡ Performance
- Site estático otimizado para carregamento instantâneo.
- Animações restritas a `transform` e opacidade, sem esconder o conteúdo caso o GSAP não carregue.
- Imagens abaixo da dobra carregadas sob demanda.

## 🤖 Instruções para assistentes de código

As referências de design e animação usadas no projeto estão registradas em [`.github/copilot-instructions.md`](.github/copilot-instructions.md), incluindo as skills de GSAP, design engineering e reconstrução 3D com img2threejs. A skill de 3D é destinada a pedidos explícitos de modelagem e não adiciona uma dependência Three.js ao site.

---

## 📂 Estrutura de Arquivos

```text
├.
├── docs
│   └── Currículo.pdf
├── experiencias.html
├── img
│   ├── banner.jpg
│   ├── ctrlvisitante.png
│   ├── foto.png
│   ├── kits.png
│   ├── lingua.jpg
│   └── multiview.png
├── index.html
├── projetos.html
├── README.md
├── script.js
└── style.css
