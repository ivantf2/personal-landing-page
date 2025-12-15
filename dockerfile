# =========================================================
# Author: Ivan
# Description: Docker image for Personal Landing Page
# Base image: NGINX (lightweight web server)
# =========================================================

#   koristimo službenu nginx sliku alpine
FROM nginx:alpine

#   uklanjamo default nginx konfiguraciju
RUN rm /etc/nginx/conf.d/default.conf

#   kopiramo nginx konfiguraciju
COPY nginx.conf /etc/nginx/conf.d/default.conf

#   kopiramo web aplikaciju u nginx web direktorij
COPY web/ /usr/share/nginx/html/

#   izlažemo/koristimo port 80 (HTTP)
EXPOSE 80

#   pokrećemo nginx u foreground modu
CMD ["nginx", "-g", "daemon off;"]
