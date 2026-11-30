FROM nginx:alpine

# Site estático da La Salvezza (um único ficheiro HTML com tudo embebido)
COPY index.html /usr/share/nginx/html/index.html

# Pequena configuração: gzip + cache + fallback para index.html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
