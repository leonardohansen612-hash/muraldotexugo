# Mural do Texugo — v1

Primeira versão funcional para GitHub + Vercel.

## Rotas
- `/` — landing
- `/post/` — página do QR / envio de foto e mensagem
- `/wall/` — telão
- `/admin/` — moderação (PIN padrão `1700`)

## Teste rápido sem Supabase
Suba o projeto no Vercel e ele funciona em **modo demo local** no mesmo navegador. Isso serve para validar layout e fluxo, mas os dados não sincronizam entre celular/TV.

## Para funcionar entre celular + TV + admin
1. Crie um projeto no Supabase.
2. Abra o SQL Editor e rode `supabase/schema.sql`.
3. Em **Project Settings → API**, copie `Project URL` e `anon public key`.
4. Abra `config.js` e preencha:

```js
window.MURAL_CONFIG = {
  SUPABASE_URL: 'SUA_URL',
  SUPABASE_ANON_KEY: 'SUA_ANON_KEY',
  ADMIN_PIN: '1700',
  HASHTAG: '#MuralDoTexugo'
};
```

5. Commit/push no GitHub. O Vercel redeploya automaticamente.

## Observação de segurança
A v1 prioriza velocidade de teste. O SQL deixa update/delete acessíveis via chave anon para o painel funcionar sem autenticação. Antes de colocar em uso público definitivo, migre as ações de moderação para autenticação Supabase ou uma Edge Function protegida.

## Instagram
Ainda não está integrado nesta v1. A arquitetura já separa o `source` de cada publicação para adicionarmos depois `instagram` sem mudar o wall.
