# Exemplo de Landing Page — Personal Trainer

Landing page **demonstrativa e fictícia** de personal trainer, criada para fins de portfólio e estudo de front-end.

> **Aviso:** a marca “Alex Exemplo”, os planos, os preços, os depoimentos e o contato são inventados. Esta página não oferece um serviço real, não realiza agendamentos reais e não contém dados pessoais ou comerciais verdadeiros.

## Funcionalidades

- Hero com apresentação fictícia do serviço e ilustração em SVG inline.
- Seção de benefícios.
- Três planos fictícios com preços apenas ilustrativos.
- Depoimentos claramente identificados como fictícios.
- Botões dos planos que pré-selecionam o plano correspondente no formulário.
- Formulário demonstrativo de agendamento com:
  - nome;
  - objetivo principal;
  - plano de interesse;
  - data preferida;
  - horário preferido;
  - mensagem adicional opcional.
- Validação dos campos obrigatórios no navegador.
- Geração local de uma prévia da mensagem de agendamento.
- Link de WhatsApp montado com o número placeholder `5500000000000`.
- Aviso visível de que o projeto é demonstrativo.
- Layout responsivo para celular, tablet e desktop.
- Menu mobile com controle por botão.
- Recursos de acessibilidade, como HTML semântico, labels nos campos, foco visível, link para pular ao conteúdo, mensagens com `aria-live` e respeito a `prefers-reduced-motion`.

Nenhum dado preenchido no formulário é salvo, enviado para um servidor ou compartilhado pela página. A mensagem é montada localmente no navegador.

## Tecnologias

- HTML5
- CSS3
- JavaScript puro
- SVG inline

O projeto não usa frameworks, bibliotecas, fontes externas, imagens externas ou qualquer outra dependência.

## Como rodar

Como é um site estático, basta abrir o arquivo `index.html` em um navegador.

Opcionalmente, para testar com um servidor local, execute na pasta do projeto:

```bash
python3 -m http.server 8000
```

Depois, acesse:

```text
http://localhost:8000
```

Para validar a sintaxe do JavaScript:

```bash
node --check script.js
```

## Estrutura

```text
exemplo-personal-trainer/
├── index.html   # Estrutura e conteúdo da landing page
├── style.css    # Layout, responsividade e estilos
├── script.js    # Menu mobile, seleção de plano e geração da mensagem
└── README.md    # Documentação do projeto
```

## O que trocar para um cliente real

Antes de usar este exemplo para um cliente real, substitua todo o conteúdo demonstrativo:

1. **Marca e identidade visual**
   - Trocar “Alex Exemplo” pelo nome ou marca real.
   - Ajustar cores, logotipo e ilustrações.
   - Adicionar fotos reais somente com autorização de uso.

2. **Textos e serviços**
   - Revisar hero, benefícios, modalidades de atendimento e diferenciais.
   - Informar local de atendimento, área de cobertura ou atendimento online, se aplicável.
   - Evitar promessas de resultado que não possam ser garantidas.

3. **Planos e preços**
   - Substituir os planos e valores fictícios pelos reais.
   - Explicar duração, frequência, forma de pagamento, cancelamento e remarcação.
   - Confirmar se os preços e condições estão atualizados antes da publicação.

4. **Depoimentos**
   - Remover os depoimentos fictícios.
   - Usar apenas relatos reais, com autorização das pessoas citadas.
   - Não inventar avaliações, resultados ou números de clientes.

5. **WhatsApp e agendamento**
   - Substituir `5500000000000` pelo número comercial real, no formato internacional.
   - Confirmar horários disponíveis e o processo real de confirmação.
   - Se necessário, integrar uma agenda ou sistema de agendamento de verdade.

6. **Informações profissionais e legais**
   - Adicionar credenciais profissionais quando forem relevantes e verificáveis.
   - Incluir política de privacidade e termos de uso, se houver coleta de dados.
   - Revisar acessibilidade, SEO, domínio, hospedagem e certificado HTTPS.

7. **Testes antes de publicar**
   - Testar o formulário e o link do WhatsApp em celular e desktop.
   - Conferir todos os textos, preços, datas e contatos.
   - Validar navegação por teclado e leitura em diferentes tamanhos de tela.
