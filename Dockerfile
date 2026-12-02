FROM nginx:alpine

# Site estático da La Salvezza
COPY index.html /usr/share/nginx/html/index.html
COPY assets/ /usr/share/nginx/html/assets/
COPY img/ /usr/share/nginx/html/img/

# gzip + cache + fallback para index.html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
