# RAIZO — сайт

Лендинг RAIZO: ИИ-бот «Рэй» для продаж в соцсетях и мессенджерах + CRM.
Статический сайт без сборки: HTML, CSS и немного JS.

## Структура

```
public/                 то, что отдаётся на домен
  index.html
  favicon.svg
  robots.txt
  assets/css/styles.css
  assets/js/hero.js     анимация главного экрана (canvas)
  assets/fonts/         Geist (SIL OFL), свой хостинг, без Google Fonts
nginx.conf              кэш, gzip, заголовки безопасности, /healthz
Dockerfile              nginx:alpine + public/
```

## Локальный просмотр

```bash
python3 -m http.server 8080 --directory public
```

## Выкладка на домен

Вариант 1 — Docker:

```bash
docker build -t raizo-site .
docker run -d --name raizo-site -p 80:80 --restart unless-stopped raizo-site
```

HTTPS ставится перед контейнером (Caddy, Traefik или nginx на хосте с Let's Encrypt).

Вариант 2 — любой статический хостинг: загрузить содержимое `public/` в корень домена.

## Перед запуском проверить

- Почта `hello@raizo.ai` в блоке контактов должна быть рабочей.
- Когда будет домен: добавить `og:url`, `canonical` и `og:image` (нужен абсолютный адрес), `sitemap.xml`.
- В `Content-Security-Policy` (`nginx.conf`) при подключении аналитики или форм добавить их адреса.
