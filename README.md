# Mural do Texugo — v2 Firebase

Versão pronta para GitHub + Vercel, conectada ao projeto Firebase `mural-do-texugo`.

## O que mudou na V5
- Firestore substituiu o Supabase.
- Celular, admin e telão sincronizam em tempo real.
- `/post/` cria publicação `pending`.
- `/admin/` aprova, rejeita e exclui.
- `/wall/` mostra somente publicações `approved`.
- Quando uma nova publicação aprovada entra, o Texugo troca para a pose de pulo e aparece um pequeno efeito de confete.
- PIN do admin: `1700`.

## Fotos nesta V5
Ainda não usamos Firebase Storage para evitar exigir plano com faturamento. A foto é redimensionada/comprimida no navegador e salva como JPEG em Data URL dentro do próprio documento do Firestore.

Isso é ótimo para validar o funcionamento, mas é uma solução de TESTE. Para uso contínuo no pub, vamos migrar as imagens para um storage gratuito/externo e deixar no Firestore apenas a URL.

## Como subir
1. Descompacte o ZIP.
2. Suba o conteúdo da pasta `mural-do-texugo-v2` para o repositório do GitHub.
3. Aguarde o deploy automático do Vercel.
4. Abra `/post/`, `/admin/` e `/wall/` em aparelhos diferentes.

## Teste recomendado
1. Abra `/wall/` no notebook/TV.
2. Abra `/admin/` e entre com PIN `1700`.
3. Abra `/post/` no celular e envie uma mensagem ou uma foto.
4. A publicação deve surgir imediatamente no admin como `pending`.
5. Clique em **Aprovar**.
6. Ela deve aparecer no telão e o Texugo deve comemorar.

## Firestore
A configuração do app Web que você criou no Firebase já está preenchida em `/config.js`.

Você deixou o Firestore em modo de teste. Isso permite a V5 funcionar agora. Não deixe essas regras abertas para uso público definitivo. O arquivo `firebase/firestore.rules` está incluído apenas como referência; o Vercel NÃO publica regras do Firestore.

## Importante antes de abrir ao público
A V5 ainda usa PIN no front-end e regras abertas de teste. Próxima etapa recomendada:
- autenticação real no admin;
- regras do Firestore seguras;
- storage externo para fotos;
- limite/antispam;
- integração Instagram como fonte adicional.


## Alterações da V5
- O mascote principal do telão foi trocado pelo Texugo fotógrafo.
- A logo oficial do Tex Pub foi adicionada ao cabeçalho da tela AO VIVO.
- A animação de comemoração da V2 continua funcionando quando uma nova publicação aprovada entra no mural.


## V5 — carrossel em tela cheia
O telão agora exibe uma publicação por vez, preenchendo toda a área do mural. As publicações aprovadas rodam em loop automático a cada 8 segundos. Novas aprovações mantêm o flash/animação de destaque e entram imediatamente no loop.


## v7
- QR Code do telão ampliado para facilitar leitura à distância.
- Tela inicial agora usa o Texugo fotógrafo.
