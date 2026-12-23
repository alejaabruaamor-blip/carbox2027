# CARBOX BRASIL — Loja e checkout

Código completo da loja e da prévia do checkout, organizado em um único projeto React + TypeScript + TanStack Start.

## Executar

Instale o Bun e, na pasta do projeto, execute:

```sh
bun install --frozen-lockfile
bun run dev
```

Abra o endereço informado no terminal. Não abra os arquivos com duplo clique: este projeto precisa do servidor de desenvolvimento.

## Verificar e gerar a versão de produção

```sh
bun run test --maxWorkers=2
bun run build
```

O GitHub armazena o código; GitHub Pages sozinho não executa este aplicativo com renderização no servidor. A configuração atual gera a versão de produção para Cloudflare por meio do Nitro. Configure a hospedagem conforme o destino escolhido.

## Organização

- `src/routes/`: início, catálogo, produtos e `/checkout`.
- `src/components/store/`: modelo compartilhado dos 15 produtos, carrinho, personalização e checkout.
- `src/components/store/imported-store.json`: conteúdo, preços e imagens originais.
- `src/components/store/vehicle-data.json`: catálogo de veículos para personalização.
- `src/test/`: testes de catálogo, personalização, destinos da compra e navegação.
- `public/media/`: imagens e fontes locais; não dependem dos endereços internos de mídia do Lovable.
- `public/imported-store.css`: visual importado da loja.
- `public/store-enhancements.css`: galeria, carrinho e personalização.
- `public/checkout.css`: aparência do checkout.

## Fluxo

Depois de preencher e confirmar a personalização, **Comprar agora** abre diretamente o checkout com os itens selecionados. **Adicionar ao carrinho** abre o carrinho. **Finalizar pedido** no carrinho abre o checkout com os itens do carrinho.

O checkout segue a referência visual enviada, com identificação, entrega, escolha de Pix/cartão e resumo da personalização. O link de exemplo não é reutilizado como pedido: cada seleção aparece no resumo local.

## Limites importantes

- Pagamento, criação de pedidos e cálculo real de frete NÃO estão conectados.
- Nenhum código Pix é gerado e os campos do cartão ficam desabilitados.
- Os campos de identificação e endereço são apenas uma prévia; não há envio ou gravação desses dados.
- Carrinho e seleção do checkout ficam na memória da sessão: recarregar a página limpa a seleção.
- As páginas de políticas, o conteúdo real de rastreio e o vídeo do GelaCar ainda dependem dos arquivos do proprietário.
- Os scripts capturados de pagamento e rastreamento da Shopify não são executados.
- Este pacote não é um tema instalável da Shopify.

## Enviar ao GitHub

Crie um repositório vazio no GitHub. Extraia o ZIP e envie **o conteúdo da pasta `carbox-brasil`**, mantendo `package.json` na raiz do repositório. Não envie o ZIP nem a pasta `node_modules`.

Para manter este projeto sincronizado com o Lovable, conecte o GitHub em **Configurações do projeto → Git** no Lovable. Essa conexão cria um novo repositório; não vincula um repositório existente criado manualmente.

## Preparação do pacote

Arquivos temporários, caches, dependências instaladas, arquivos de ambiente e metadados Git foram excluídos. Mídias idênticas foram consolidadas sem perda de qualidade. Os dois catálogos JSON foram compactados sem alterar seus dados. A estrutura original e o arquivo de versões das dependências foram preservados.

## Verificação desta entrega

Os 12 testes passaram e `bun run build` concluiu com sucesso no pacote com mídias locais, usando as dependências instaladas do projeto. Uma instalação nova das dependências em outra máquina não foi executada.
