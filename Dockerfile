# Site statique Cours 6e : nginx sert le dossier docs/ sur le port 80.
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY docs/ /usr/share/nginx/html/
EXPOSE 80
