# Desafio 2: Formulário com Validação — Programa Trilhas

## Sobre o Projeto

Este projeto consiste em uma página web de **Formulário de Inscrição** desenvolvida em dupla para o **Desafio 2 do Programa Trilhas (Inova Maranhão)**. O objetivo principal é construir a interface fiel ao protótipo disponibilizado no Figma e validar os dados preenchidos pelo participante antes do envio, exibindo mensagens claras de erro abaixo de cada campo quando necessário.

## Layout de Referência

A interface segue o design oficial e o *Style Guide* do **Desafio 2 — Trilhas 3** no Figma, dividida em duas colunas:
- **Coluna esquerda:** Formulário de inscrição com campos de dados pessoais, aceite dos Termos e Política de Privacidade e botões de ação (*Cancelar* e *Fazer inscrição*).
- **Coluna direita:** Painel institucional na cor azul (`#2135A6`) com a ilustração principal e as logos oficiais do **Programa Trilhas** e **Inova Maranhão**.

## Tecnologias Utilizadas

- **HTML5:** Estruturação semântica da página, cabeçalho, `fieldset`, rótulos (`label`), campos de entrada e atributos de acessibilidade (`aria-live`, `aria-describedby`).
- **CSS3:** Estilização fiel ao *Style Guide* (fonte *Poppins*, variáveis CSS para paleta de cores, *CSS Grid* / *Flexbox*, estados de foco/erro e responsividade).
- **JavaScript (ES6+):** Formatação amigável e validação dos dados digitados em tempo real e no envio do formulário.
- **Git e GitHub:** Controle de versão e colaboração em dupla com commits organizados por etapa.

## Estrutura de Pastas

```text
desafio-2-trilhas/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── icons/          # Ícones em SVG e PNG separados do Style Guide
    ├── illustrations/  # Ilustração principal do painel lateral
    └── logos/          # Logos separadas (Trilhas, Inova Maranhão e combinada)
```

## Regras de Validação Implementadas

| Campo | O que é conferido pelo JavaScript |
| :--- | :--- |
| **Data de nascimento** | Confere se a data existe no calendário (incluindo meses de 30/31 dias e anos bissextos, rejeitando datas inexistentes como `31/02`) e impede datas no futuro. |
| **CPF** | Confere se há exatamente 11 dígitos numéricos, rejeita sequências repetidas (`111.111.111-11`) e valida o cálculo oficial dos dois dígitos verificadores. |
| **E-mail** | Confere o formato padrão de e-mail contendo `@` e um domínio válido (exemplo: `nome@email.com`). |
| **Telefone** | Confere a presença de DDD + número (`10` ou `11` números no total) e impede a utilização de letras. |

## Como Executar o Projeto

1. Clone este repositório:
   ```bash
   git clone <URL_DO_REPOSITORIO>
   ```
2. Acesse a pasta do projeto e abra o arquivo `index.html` diretamente no navegador de sua preferência.

## Desenvolvimento em Dupla

Projeto desenvolvido colaborativamente para o **Programa Trilhas — Inova Maranhão**, com divisão das etapas de estruturação HTML, organização de ativos visuais, estilização CSS, lógica de validação em JavaScript e documentação.
