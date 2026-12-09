# Currais Novos Sustentável

Site de conscientização ambiental para Currais Novos/RN: aquecimento global, Caatinga, dicas práticas, ações no município e participação da comunidade.

Projeto do IFRN – Campus Currais Novos. Feito com HTML, CSS e JavaScript puros, sem dependências e sem servidor.

## Ver no navegador

Abra o arquivo `index.html` em qualquer navegador. Não é preciso instalar nada.

## Como editar o conteúdo

Quase tudo o que aparece no site está em `js/content.js`:

- `dicas`: as dicas de água, energia, resíduos e consumo.
- `caatinga`: textos e o dado de destaque (com a fonte).
- `acoes`: campanhas, mutirões e eventos. Para ocultar a seção, deixe a lista vazia: `acoes: []`.
- `energia` e `comoContribuir`: textos da seção de energia e da lista de passos.
- `fontes`: referências exibidas no rodapé da página.
- `contato.email`: e-mail que recebe as sugestões do formulário. **Troque pelo e-mail real antes de publicar.**

Os textos são inseridos como texto puro, então não use HTML dentro de `content.js`.

## QR Codes por local

Use um link com o parâmetro `origem` para cada local. Assim, a página mostra de qual ponto a pessoa veio:

```
https://SEU-USUARIO.github.io/currais-novos-sustentavel/?origem=Escola%20Estadual%20X
https://SEU-USUARIO.github.io/currais-novos-sustentavel/?origem=UBS%20Centro
```

Gere um QR Code para cada link com um gerador gratuito.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub chamado `currais-novos-sustentavel` (público).
2. Envie os arquivos deste projeto para a branch `main`. Os arquivos devem ficar na raiz do repositório, junto com `index.html`.
3. No repositório, vá em **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`.
5. Em alguns minutos, o site fica disponível em `https://SEU-USUARIO.github.io/currais-novos-sustentavel/`.

## Limitações conhecidas (versão 1)

Por ser um site estático, esta versão não tem:

- **Painel de administração com login.** Para atualizar conteúdo, edite `js/content.js` e envie a mudança para o GitHub.
- **Armazenamento das sugestões.** O formulário abre o e-mail do visitante com a mensagem pronta. Para salvar as respostas em um serviço externo (como Formspree ou Google Forms), ajuste o `submit` em `js/app.js`.
- **Moderação de sugestões**, pois nada é publicado automaticamente.

Essas funções exigem um servidor ou um serviço externo e ficam para uma próxima versão.

## Estrutura

```
index.html          página principal
css/styles.css      estilos
js/content.js       conteúdo editável
js/app.js           montagem da página, origem do QR Code e formulário
README.md           este arquivo
```

## Fontes do conteúdo

Os dados e conceitos vêm da monografia “Terra em aquecimento, futuro em risco” (IFRN – Campus Currais Novos, 2026) e das fontes listadas no próprio site, como IPCC, MapBiomas, INPE, Embrapa, INSA e EPE.

## Imagens

As ilustrações ficam na pasta `img/`:

- `hero-caatinga.svg`: fundo da página inicial (mandacarus e juazeiro).
- `vegetacao-potiguar.svg`: Caatinga após as chuvas.
- `energia-solar.svg`: painéis solares no semiárido.

São ilustrações criadas para o projeto. Para usar fotos reais (por exemplo, de Currais Novos ou da Caatinga, com autorização ou licença de uso livre), substitua o arquivo mantendo o mesmo nome. Se mudar a extensão para `.jpg`, atualize o caminho em `index.html` (e em `css/styles.css` para o fundo do hero). Cite o autor da foto na legenda.

## Atualizar o site no GitHub

Depois de editar os arquivos, no terminal dentro da pasta do projeto:

```powershell
powershell -ExecutionPolicy Bypass -File .\atualizar-github.ps1 "Descrição da mudança"
```

O script envia as alterações para o repositório. A página atualiza em 1 a 3 minutos.
