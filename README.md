# IRL Live HUD

[English](#english) | [Русский](#russian)

---

## English

A single combined HTML overlay for IRL streams (cycling, hiking, walking, and outdoor broadcasts) that brings **Speed**, **Distance**, **Elevation**, **Local Time (24h)**, and a **Live Map** together into one web source. Designed for streaming apps with limited overlay slots (such as **PRISM Live Studio**).

![IRL Live HUD Preview](./screenshot.png)

### Features
- **All-in-one layout:** Speed (`km/h`), Distance (`km`), Elevation (`m`), 24-hour Local Time (`HH:mm`), and a live map in one overlay.
- **Transparent background:** Layers cleanly over your stream scene.
- **100% Free Hosting:** Runs completely free on your own **GitHub Pages**.
- **Simple URL parameter:** Pass your RTIRL **Pull Key** via `?key=`.

### Setup Guide

#### 1. Sign In to RTIRL and Copy Your Keys
1. Go to **[RealtimeIRL (RTIRL)](https://rtirl.com/)** and sign in with your streaming account (for example, **Twitch**).
2. Open your keys/settings on RTIRL and copy your **Publish Key** (for the mobile app) and **Pull Key** (for the overlay URL).

#### 2. Download and Set Up the Mobile App (iPhone / Android)
1. Install the **RealtimeIRL** app on your phone:
   - **iPhone (App Store):** [RealtimeIRL on the App Store](https://apps.apple.com/pt/app/realtimeirl/id1558493719?l=en-GB)
   - **Android (Google Play):** [RealtimeIRL on Google Play](https://play.google.com/store/apps/details?id=com.rtirl.beacon&hl=en)
2. Grant location permissions so the app can track your movement.
3. Open the app settings and paste your **Publish Key**.

#### 3. Host Your Own Copy on GitHub Pages (Completely Free)
1. Sign in to **GitHub** and click **Fork** at the top right of this repository to copy the project to your own GitHub account (or create a new public repository and upload `index.html`).
2. Open your copied repository and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Choose your branch (for example, `main`) and folder (`/ (root)`), then click **Save**.
5. Wait 1–2 minutes and refresh the page — GitHub Pages will display your free public link (`https://<your-github-username>.github.io/irl-hud-overlay/`).

#### 4. Add the Overlay to Your Streaming App (e.g., PRISM Live)
1. Build your personal overlay URL by adding `?key=` and your **Pull Key** to your GitHub Pages link:
   ```text
   https://<your-github-username>.github.io/irl-hud-overlay/?key=YOUR_PULL_KEY
   ```
2. In **PRISM Live** (or another streaming app), add a **Web / URL** overlay source and paste the URL above.
3. Resize and position the overlay on your canvas.

### How to Use During a Stream
1. **Before going live:** Open the **RealtimeIRL** app on your phone and turn **ON** broadcasting/tracking. Without active broadcasting in the app, speed, distance, elevation, and map data will not appear on the overlay.
2. **After finishing your stream:** Remember to turn **OFF** broadcasting in the **RealtimeIRL** app so GPS tracking does not drain your phone's battery in the background.

> **Privacy Note:** Do not show your full URL containing your `Pull Key` on stream or share it publicly—anyone with the link can view your live location and stats while tracking is active.

---

## Русский

Единый HTML-оверлей для IRL-стримов (велосипед, хайкинг, прогулки и любые выездные трансляции), который объединяет **скорость**, **дистанцию**, **высоту над уровнем моря**, **местное время в 24-часовом формате** и **живую карту** в одном веб-источнике. Подойдёт для приложений стриминга с ограниченным числом слотов под оверлеи (например, **PRISM Live Studio**).

![Превью IRL Live HUD](./screenshot.png)

### Возможности
- **Всё в одном виджете:** скорость (`км/ч`), дистанция (`км`), высота над уровнем моря (`м`), локальное время (`HH:mm`, 24 часа) и живая карта в одном оверлее.
- **Прозрачный фон:** аккуратно накладывается поверх изображения камеры или сцены.
- **Полностью бесплатно:** хостинг на вашем **GitHub Pages** не требует оплаты.
- **Подстановка ключа через URL:** ваш **Pull Key** передаётся параметром `?key=`.

### Инструкция по настройке

#### 1. Войдите на сайт RTIRL и скопируйте ключи
1. Перейдите на сайт **[RealtimeIRL (RTIRL)](https://rtirl.com/)** и войдите через свой аккаунт стриминга (например, **Twitch**).
2. Скопируйте ваш **Publish Key** (понадобится для приложения на телефоне) и **Pull Key** (понадобится для ссылки оверлея).

#### 2. Скачайте и настройте приложение на телефоне (iPhone / Android)
1. Скачайте приложение **RealtimeIRL** на смартфон и разрешите доступ к геолокации:
   - **iPhone (App Store):** [RealtimeIRL в App Store](https://apps.apple.com/pt/app/realtimeirl/id1558493719?l=en-GB)
   - **Android (Google Play):** [RealtimeIRL в Google Play](https://play.google.com/store/apps/details?id=com.rtirl.beacon&hl=en)
2. Откройте настройки приложения и вставьте **Publish Key**.

#### 3. Разверните свою копию на GitHub Pages (абсолютно бесплатно)
1. Войдите в **GitHub** и нажмите **Fork** в правом верхнем углу этого репозитория, чтобы скопировать проект в свой аккаунт (либо создайте свой публичный репозиторий и загрузите туда файл `index.html`).
2. Откройте ваш скопированный репозиторий и перейдите в **Settings → Pages**.
3. В разделе **Build and deployment → Source** выберите **Deploy from a branch**.
4. Выберите основную ветку (обычно `main`) и корневую папку (`/ (root)`), затем нажмите **Save**.
5. Подождите 1–2 минуты и обновите страницу — GitHub Pages выдаст ваш бесплатный публичный адрес (`https://<ваш-ник>.github.io/irl-hud-overlay/`).

#### 4. Добавьте оверлей в приложение для стриминга (например, PRISM Live)
1. Соберите свою ссылку, добавив `?key=` и ваш **Pull Key** в конец адреса вашего GitHub Pages:
   ```text
   https://<ваш-ник>.github.io/irl-hud-overlay/?key=ВАШ_PULL_KEY
   ```
2. В **PRISM Live** (или другом приложении для стриминга) добавьте источник веб-страницы / URL-оверлей и вставьте полученную ссылку.
3. Выберите удобный размер и расположение оверлея на экране трансляции.

### Как пользоваться во время стрима
1. **Перед началом стрима:** откройте приложение **RealtimeIRL** на телефоне и **включите передачу данных (трансляцию)**. Если не включить передачу в приложении, скорость, дистанция, высота и карта на оверлее показываться не будут.
2. **После окончания стрима:** не забудьте **выключить передачу данных** в приложении **RealtimeIRL**, чтобы GPS и геолокация не разряжали батарею вашего телефона.

> **Важно:** не показывайте в кадре или чате полную ссылку с вашим `Pull Key` — по ней можно увидеть текущие координаты и статистику во время активной передачи данных.
