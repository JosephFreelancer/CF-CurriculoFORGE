# Relatório técnico — CV Forge

## Objetivo

O CV Forge é um protótipo de automatizador de currículo feito com HTML, CSS e JavaScript puro. Ele permite preencher os dados do candidato, visualizar a prévia em tempo real, carregar um exemplo, limpar o formulário e imprimir/salvar a prévia como PDF pelo navegador.

## Tecnologias

- HTML5: estrutura da interface e do formulário.
- CSS3: identidade visual, layout, responsividade e impressão.
- JavaScript: lógica, eventos, atualização da prévia e preparação da integração com IA.
- `window.print()`: aproveita a função de impressão do navegador para gerar PDF.

## Arquitetura

```text
index.html
   ↓
formulário
   ↓ eventos input
script.js
   ↓
pré-visualização
   ↓
style.css
   ↓
layout responsivo
```

## Explicação do HTML

O arquivo `index.html` organiza o projeto em quatro áreas principais: cabeçalho, apresentação, editor do currículo e prévia.

O formulário usa `label`, `input` e `textarea`. Cada campo possui um `id`, permitindo que o JavaScript encontre aquele elemento e use o valor digitado pelo usuário.

A área `resume-paper` funciona como o papel do currículo. Ela possui elementos separados para nome, cargo, contatos, perfil, experiência, formação e habilidades.

## Explicação do CSS

O CSS usa variáveis em `:root` para deixar as cores fáceis de alterar. O fundo é predominantemente preto e os destaques usam azul.

O `display: grid` organiza os dois grandes painéis em computadores. Em telas menores, uma media query altera o layout para uma coluna.

Outra media query, em `max-width: 720px`, ajusta campos, botões e espaçamentos para celulares.

A regra `@media print` esconde o editor e deixa apenas o currículo para impressão.

## Explicação do JavaScript

A função `updatePreview()` lê os valores do formulário e coloca os dados na prévia.

Os eventos `input` fazem a atualização acontecer enquanto o usuário digita:

```javascript
Object.values(fields).forEach(field => field.addEventListener("input", updatePreview));
```

A função `addSkill()` cria as etiquetas de habilidades dinamicamente.

O botão “Carregar exemplo” preenche os campos com dados fictícios de demonstração.

O botão “Imprimir / PDF” usa:

```javascript
window.print();
```

## Integração com IA

É possível integrar IA nesse projeto. A versão atual possui `generateWithAI()` como ponto de entrada para essa integração.

O fluxo recomendado para IA real é:

```text
Navegador
   ↓
JavaScript
   ↓
Backend / API própria
   ↓
Serviço de IA
   ↓
Resposta tratada
   ↓
Currículo
```

Não é recomendado colocar uma chave secreta de API diretamente no JavaScript entregue ao navegador, pois ela pode ser exposta.

Você também pode adaptar o projeto para usar Puter, desde que siga a API e as regras atuais do serviço.

## O que a IA poderia fazer

- Melhorar o resumo profissional.
- Transformar informações curtas em descrições mais profissionais.
- Adaptar o currículo para uma vaga específica.
- Sugerir palavras-chave com base em uma descrição de vaga.
- Identificar informações faltantes.
- Ajudar a corrigir gramática.

A IA não deve inventar experiências, cursos, empresas ou habilidades que o candidato não informou.

## Limitações atuais

1. Os dados não são salvos em banco de dados.
2. Ao atualizar a página, o formulário volta ao estado inicial.
3. A IA real ainda não está conectada.
4. Existe apenas um modelo visual de currículo.
5. Não há login ou contas de usuário.
6. Não há histórico de currículos.
7. A geração de PDF usa o sistema de impressão do navegador.
8. O projeto não possui backend.
9. Ainda não existe análise automática de vagas.
10. Validações avançadas podem ser adicionadas.

## Próximas versões

### Versão 1.1

- `localStorage` para salvar o currículo no navegador.
- Mais modelos de currículo.
- Validação avançada dos campos.
- Contador de caracteres.

### Versão 2.0

- Backend.
- IA real.
- Geração de resumo e experiência com IA.
- Adaptação para descrição de vagas.

### Versão 3.0

- Login e cadastro.
- Banco de dados.
- Histórico de currículos.
- Compartilhamento por link.
- Dashboard.

## Conclusão

O projeto já funciona como uma base de estudo e de portfólio. Ele usa somente HTML, CSS e JavaScript no frontend, possui responsividade para computador, tablet e celular e deixa uma estrutura clara para evoluir até um sistema com backend e IA.
