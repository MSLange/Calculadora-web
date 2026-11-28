# Calculadora Web

Projeto de uma calculadora web.

## Tecnologias

- HTML: estrutura da interface.
- CSS: estilização e responsividade.
- JavaScript puro: lógica matemática, eventos e atualização do visor.

## Justificativa da escolha

Foi escolhido JavaScript puro porque a aplicação é pequena e não necessita de um framework como Vue.js. Essa escolha reduz a complexidade, não necessita da instalação de dependências e permite aplicar diretamente os conceitos de manipulação do DOM, tratamento de eventos e atualização dinâmica da interface. As operações são implementadas com funções e operadores matemáticos, sem utilizar eval().

## Como executar

Baixe os arquivos do repositório, mantenha-os na mesma pasta e abra o arquivo `index.html` no navegador. Não é necessário instalar nenhuma ferramenta ou iniciar um servidor.

## Funcionalidades

- Adição, subtração, multiplicação e divisão.
- Números decimais, limpeza e tratamento de divisão por zero.
- Apagar último dígito, porcentagem (divide o número por 100) e raiz quadrada.
- Suporte ao teclado: números, operadores, Enter, Backspace, Escape e Delete.
- Temas claro e escuro e histórico da sessão.

As operações são calculadas na ordem de entrada. O histórico é mantido somente enquanto a página estiver aberta.

## Estrutura

- `index.html`: interface.
- `style.css`: aparência e responsividade.
- `script.js`: lógica e eventos.
- `README.md`: documentação.
