# Social App - apresentação comercial

Apresentação comercial do Social App para organizações que cuidam de uma comunidade: clubes, associações, redes de ensino e empresas. São 50 slides em um único arquivo: 27 no fluxo principal (a carta e mais 26 numerados) e 23 no apêndice (A01 a A23), `pitch.socialapp.html`, em palco de 1920x1080 escalado à janela.

## Abrir

- Dê duplo clique em `pitch.socialapp.html`.
- Com internet, a biblioteca Motion (jsDelivr) anima a entrada de cada slide.
- Sem internet, ou com "reduzir movimento" ligado no sistema, cada slide já aparece no estado final. O conteúdo é o mesmo.

## Apresentar

| Ação | Como |
|---|---|
| Avançar | Seta direita, seta para baixo, Page Down, espaço, roda do mouse, deslizar o dedo, clique no slide, botão de avançar |
| Voltar | Seta esquerda, seta para cima, Page Up, Shift+espaço, clique nos 30% à esquerda da janela, botão de voltar |
| Primeiro / último slide | Home / End |
| Tela cheia | F |

- Cada slide revela suas etapas antes de passar ao próximo, e voltar recolhe as etapas.
- Link direto: `pitch.socialapp.html#N` abre o slide na posição N, contando todos os slides; `pitch.socialapp.html#s90-acesso` abre o slide pelo id. A carta de abertura não tem número na tela, então `#N` é sempre o número do rodapé mais 1 (o slide 05 é `#6`).
- Links internos: os blocos do slide de segurança e o índice do apêndice abrem o slide de detalhe com um clique; cada slide do apêndice tem um link de volta no rodapé. Os mesmos links funcionam no PDF.
- O contador de navegação mostra a posição entre os 50 slides. O rodapé numera o fluxo principal de 01 a 26 e o apêndice de A01 a A23, para o encerramento não anunciar que falta metade do deck.
- Referências entre slides nas notas: escreva `[[s60-seguranca]]`; o build troca pelo número do rodapé (slide 17, A05), então as notas não ficam desatualizadas quando um slide muda de lugar.
- Notas do apresentador seguem um formato: Fala (o que dizer), Transição (a ponte para o próximo slide), Se perguntarem (respostas honestas, limites do produto hoje) e Fontes (caminhos no código).
- Notas do apresentador: ficam no código, como comentários `<!-- Notas: ... -->` dentro de cada slide em `src/sections/`. Não aparecem na tela.

## Editar textos

- Tecla E liga e desliga o modo de edição. O botão "Modo de edição (E)" aparece ao passar o mouse no canto superior esquerdo. Esc sai do modo.
- Títulos, parágrafos e itens de lista ficam editáveis. As edições ficam salvas só neste navegador.
- Ctrl+S (Cmd+S no Mac) baixa uma cópia do HTML com as edições.
- Contato no encerramento: o arquivo sai sem contato. No modo de edição aparece a linha "Nome · e-mail · telefone" abaixo dos próximos passos; digite, saia com Esc e salve com Ctrl+S antes de enviar.
- Mudança definitiva vai no código-fonte (`src/sections/`), seguida de um novo build.

## Exportar PDF

- Ctrl+P, destino "Salvar como PDF", margens "Nenhuma" e "Gráficos de plano de fundo" ligado.
- Sai um slide por página, já no estado final, sem os controles de navegação.

## Gerar a partir do código

Rode na pasta desta apresentação:

```
python3 src/build.py                                  # gera pitch.socialapp.html
python3 src/build.py --out /caminho/teste.html        # gera em outro arquivo
python3 src/build.py --only s10,s11 --out /caminho/teste.html   # só os slides cujo arquivo começa com s10 ou s11
```

- `pitch.socialapp.html` é saída do build: não edite à mão.

Auditoria de layout (precisa das dependências do repositório instaladas, inclui `playwright-core`):

```
node src/audit.js pitch.socialapp.html /caminho/saida            # movimento reduzido, achados + capturas PNG
MOTION=1 node src/audit.js pitch.socialapp.html /caminho/saida   # movimento ligado, espera a entrada
PRINT=1 node src/audit.js pitch.socialapp.html /caminho/saida    # mídia de impressão, gera print.pdf
```

- Um terceiro argumento opcional limita os slides, por exemplo `1,4,9`.
- Resultado esperado: cada slide `clean` e `ERRORS: none`.
- Formato de uma seção, classes, logo, ícones e animação: `src/KIT.md`.

## Roteiro

Número = o que aparece no rodapé do slide.

| Nº | Slide | Arquivo |
|---|---|---|
| **Abertura** | | |
| sem número | Carta de abertura | s00-carta |
| 01 | Feito para sua comunidade | s01-capa |
| **Por quê** | | |
| 02 | O problema e o que ele custa | s03-problema |
| 03 | Três cadastros viram um membro só | s04-padronizacao |
| 04 | Uma plataforma em vez de quatro | s05-solucao |
| 05 | Um app para o membro, um backoffice para a equipe (e a legenda dos selos) | s06-quem-usa |
| 06 | Várias marcas, uma plataforma | s07-marcas |
| **Comunicação** | | |
| 07 | Feed | s11-feed |
| 08 | Eventos | s12-eventos |
| 09 | Moderação por inteligência artificial | s14-moderacao |
| **Marketplace** | | |
| 10 | A organização e cada comunidade vendem no mesmo marketplace | s20-marketplace |
| **CRM** | | |
| 11 | Boards (com link para titular e dependentes) | s30-crm |
| **Helpdesk** | | |
| 12 | Atendimento (com link para chamados e SLA) | s40-helpdesk |
| 13 | Novo board, sem programar | s41-criar-board |
| **Controle de acesso** | | |
| 14 | A sede sabe quem usou o quê, onde e quando | s45-acesso-sede |
| 15 | Reconhecimento na entrada, sem catraca | s46-acesso-ambiente |
| 16 | Rosto na catraca | s47-acesso-catraca |
| 17 | Carteirinha digital no celular | s48-acesso-carteirinha |
| **Inteligência artificial e direção** | | |
| 18 | Inteligência artificial em cada produto | s49-inteligencia-artificial |
| 19 | Painéis: a marca inteira à vista | s52-paineis |
| **Segurança** | | |
| 20 | Seus dados trancados (cadeado) | s57-seguranca-dados |
| 21 | Blindagem contra ataques (colete) | s58-seguranca-ataques |
| 22 | Cada usuário no seu lugar (armadura) | s59-seguranca-usuarios |
| 23 | Segurança controle por controle | s60-seguranca |
| **Fechamento** | | |
| 24 | Por que Social App | s80b-porque |
| 25 | O seu projeto | s81-implantacao |
| 26 | Encerramento e próximos passos | s82-encerramento |
| **Apêndice** | | |
| A01 | Apêndice: produto e segurança em detalhe | s83-apendice |
| A02 | Estrutura das comunidades | s83b-estrutura |
| A03 | Conversas cifradas | s84-conversas |
| A04 | Política de conteúdo | s84b-politica |
| A05 | Revendedores | s85-revendedores |
| A06 | Pedidos | s85b-pedido |
| A07 | Titular e dependentes | s85c-titular |
| A08 | Análise da inteligência artificial | s86b-ia-ocr |
| A09 | Campos sob medida | s87-campos |
| A10 | Chamados e SLA | s87c-chamados |
| A11 | Inteligência artificial nos boards | s88-ia-campo |
| A12 | Canais e integrações | s89-integracoes |
| A13 | Mapa da plataforma | s89b-mapa |
| A14 a A23 | Segurança: Acesso, Permissões, Auditoria, Criptografia, Chaves, LGPD, Nuvem, Perímetro, Monitoramento, Operação | s90-acesso a s99-operacao |

Numeração dos arquivos: s0x abertura, s1x Comunicação, s2x Marketplace, s3x CRM, s4x Helpdesk e controle de acesso (s45 a s49), s52 painéis, s57 a s60 segurança, s8x fechamento, s83 a s99 apêndice. O build junta as seções em ordem de nome de arquivo; um sufixo de letra (`s80b`, `s83b`, `s84b`, `s85b`, `s85c`, `s86b`, `s87c`, `s89b`) entra logo depois do número. `s09-frames.css` (só CSS) guarda a moldura de celular e de janela das telas de comunidade. O apêndice começa no slide marcado com `data-appendix` (o divisor `s83`).

- No PDF, a carta de abertura não sai: o arquivo começa na capa.

## Selos de status

- **Produto**: já funciona no código do produto hoje.
- **Customização**: existe no código e é ajustado para o cliente (falta uma parte, ou ainda não está ligado).
- **Implantação**: entra com o projeto de implantação; ainda não existe no código do produto.

Nomes definidos na reunião de 2026-11-30 (antes: Em produção, Na implantação, Proposto). As classes CSS continuam `k-st-live`, `k-st-rollout`, `k-st-proposed`.

Regra: um selo nunca promete mais do que o código entrega. Na dúvida, use o status mais baixo.
