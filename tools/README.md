# Social App - funcionalidades por produto

`funcionalidades.socialapp.html` é o catálogo de funcionalidades do Social App, produto por produto: Comunicação, Marketplace, CRM e Helpdesk, item por item e com o selo de status de cada item, e o App do ERP, um app para cada tipo de comunidade. É um documento para consulta e para anexar a uma proposta; a apresentação comercial é `../slides/pitch.socialapp.html`, e os dois usam o mesmo kit.

O HTML é gerado. Não edite o arquivo gerado: edite os slides em `src/sections/` (um arquivo `sNN-*.html` por slide, o CSS comum em `a00-catalogo.css`) e gere de novo.

## Gerar

A partir de `c:\workspace\tuc.ai\core`:

```
python docs/pitchs/socialapp/slides/src/build.py --sections docs/pitchs/socialapp/funcionalidades/src/sections --title "Social App - funcionalidades por produto" --out docs/pitchs/socialapp/funcionalidades/funcionalidades.socialapp.html
```

Conferir (cada slide deve sair `clean` e o fim deve dizer `ERRORS: none`):

```
node docs/pitchs/socialapp/slides/src/audit.js docs/pitchs/socialapp/funcionalidades/funcionalidades.socialapp.html <pasta temporária>
MOTION=1 node docs/pitchs/socialapp/slides/src/audit.js ...
PRINT=1 node docs/pitchs/socialapp/slides/src/audit.js ...
```

As regras do kit (texto acima de y 920, no mínimo 20px, sem palavra sozinha na última linha, Notas em todo slide) estão em `../slides/src/KIT.md`.

## Selos de status

- **Produto** - já funciona
- **Customização** - existe e é ajustado para você
- **Implantação** - entra no projeto

Um selo nunca promete mais do que o código entrega; na dúvida vale o mais baixo. Se um selo mudar, recontar os totais na capa, no índice e no divisor do produto. O App do ERP não leva selo.

## Novo app do ERP

O App do ERP tem um app por tipo de comunidade (Escola, Clube, Hotel, Condomínio, Agremiação, Academia). Só a Escola tem conteúdo hoje (`s51-erp-escola-pais`, `s52-erp-escola-equipe`). Para incluir outro tipo, a partir do modelo `src/sections/_app-erp-modelo.html` (arquivos com `_` não entram no documento):

1. Copie o modelo para `src/sections/s53-erp-<tipo>.html`, com o tipo em minúsculas e sem acento (`s53-erp-clube.html`). Um segundo slide do mesmo tipo leva uma letra: `s53b-erp-clube.html`.
2. Na tag `section`, troque `s53-erp-tipo` pelo nome do arquivo sem `.html`, no `id` e no `data-id`, e o `aria-label` por `App do ERP · <Tipo>: <título>`.
3. No eyebrow, troque `Tipo` pelo tipo: `App do ERP · Clube`.
4. Troque o título, os grupos e as linhas. A contagem ao lado do grupo (`fl-n`) é o número de linhas. Tire a classe `erp-eg` do que trocar: ela pinta de amarelo o que ainda é exemplo.
5. Escreva as Notas do slide (Fala, Transição, Se perguntarem, Fontes), como nos slides da Escola.
6. Em `s50-app-erp.html`, no cartão do tipo, troque `<span class="s50-type-q">Sob medida</span>` por um link por slide, como no cartão Escola: `<a class="k-jump s50-type-link" href="#s53-erp-clube"><span>Acesso dos membros</span><span class="s50-type-n">12 itens</span></a>`. Atualize as Notas do `s50`.
7. Na Transição das Notas do slide anterior, ponha o título do novo slide.
8. Gere de novo com o comando acima e confira com o audit.

Para ver só o modelo e os slides do App do ERP, gere em uma pasta temporária com `--samples --only a00,_app-erp,s5 --out <pasta temporária>/modelo.html` no lugar do `--out` acima (`a00` traz o CSS comum).

O divisor tem lugar para seis cartões. Um sétimo tipo pede outra grade em `s50-app-erp.css`.
