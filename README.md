# Personal Landing Page

Statična web stranica pokretana s NGINX-om u lightweight Alpine Docker image-u.

## Sadržaj
- index.html,about.html
- CSS
- JavaScript

## Port
- 80 (HTTP)

## Kako koristiti

### Preuzimanje image-a
```bash
docker pull ivaaan369/personal-landing-page:latest
```
### Pokretanje image-a
```bash
docker run -d -p 8080:80 --name landing-page ivaaan369/personal-landing-page:latest
```
### Zaustavljanje container-a
```bash
docker stop landing-page
docker rm landing-page
```