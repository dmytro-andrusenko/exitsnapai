#!/bin/bash

# Остановка приложения
pm2 stop exitsnapai

# Получение последних изменений
# git pull origin main

# Установка зависимостей
npm install

# Сборка приложения
npm run build

# Запуск приложения
pm2 start ecosystem.config.js --env production

# Сохранение конфигурации PM2
pm2 save

# Проверка статуса
pm2 status 