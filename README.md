# NOËL — A little world of wonder

Experiência digital de Natal, em português, criada com HTML, CSS e JavaScript nativo.

## Executar localmente

1. Extraia a pasta `NOEL`.
2. Abra um terminal dentro dela.
3. Execute:

```bash
python3 -m http.server 8000
```

4. Acesse `http://localhost:8000`.

> Use um servidor local (não abra o HTML diretamente), pois os scripts usam módulos JavaScript.

## Personalização

- **Piano:** coloque um arquivo de áudio MP3 chamado `piano.mp3` em `assets/audio/`.
- **Fotografias:** adicione imagens chamadas `ballet.jpg`, `climbing.jpg` e `kindness.jpg` em `assets/images/isa/`. Se não adicionar, as ilustrações CSS continuam visíveis.
- **Carta:** edite os parágrafos em `index.html` para personalizar a mensagem.
- **Constelações:** altere os textos `data-message` dos botões `.star-point`.

## Estrutura

```text
NOEL/
├── index.html
├── assets/
│   ├── audio/
│   └── images/isa/
├── scripts/
│   ├── app.js
│   ├── navigation.js
│   ├── music.js
│   ├── constellations.js
│   └── surprises.js
└── styles/
    ├── main.css
    ├── animations.css
    └── responsive.css
```

## Recursos

- Cinco cenas navegáveis e indicadores de capítulo.
- Abertura cinematográfica com neve em Canvas.
- Envelope interativo e carta.
- Constelação com quatro mensagens descobríveis.
- Galeria com espaços para fotografias e ilustrações de fallback.
- Trilha sonora com fade-in/fade-out e pausa quando a aba fica oculta.
- Mensagem secreta em diálogo acessível.
- Layout responsivo e suporte a `prefers-reduced-motion`.

## Publicação

O projeto pode ser publicado no GitHub Pages usando a pasta raiz do repositório como origem. Não há dependências de build nem instalação de pacotes.
