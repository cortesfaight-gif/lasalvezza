# La Salvezza — deploy no Coolify

Site estático (um único `index.html` com tudo embebido). Publica como contentor nginx.

## ⚠️ Primeiro: segurança
Partilhou a palavra-passe do servidor e um token do Coolify no chat.
**Troque a palavra-passe de `185.215.164.253`** e **gere novamente o token**
no Coolify (Settings → API Tokens) assim que terminar.

## Ficheiros
- `index.html` — o site completo
- `Dockerfile` — nginx:alpine a servir o index
- `nginx.conf` — gzip + cache
- `.dockerignore`

---

## Opção A — via Git (recomendada)

1. Cria um repositório (GitHub/GitLab), por ex. `lasalvezza-site`, e envia esta pasta:
   ```bash
   cd deploy
   git init
   git add .
   git commit -m "La Salvezza site"
   git branch -M main
   git remote add origin git@github.com:TEU_USER/lasalvezza-site.git
   git push -u origin main
   ```
2. No Coolify: **+ New → Resource → Application**.
3. Fonte: **Public/Private Repository** → escolhe o repo e a branch `main`.
4. **Build Pack: Dockerfile** (ele deteta o `Dockerfile`).
5. **Port (Ports Exposes): `80`**.
6. Em **Domains**, mete o teu domínio (ou usa o domínio automático do Coolify).
7. **Deploy**. ✅

## Opção B — sem Git (upload do Dockerfile)

1. No Coolify: **+ New → Resource → Dockerfile**.
2. Cola o conteúdo do `Dockerfile` **e** garante que o `index.html` e o
   `nginx.conf` ficam no mesmo contexto (a Opção A é mais simples para isto).
3. Port `80` → Domínio → **Deploy**.

---

## Atualizar o site mais tarde
Substitui o `index.html` no repositório (`git commit` + `git push`) e o Coolify
volta a fazer deploy automático (se o auto-deploy estiver ligado), ou clica **Redeploy**.

## Nota sobre as imagens
As fotos dos produtos são **stock livre do Unsplash** (placeholders). Para a loja
real, substitui pelas fotos dos teus próprios artigos.
