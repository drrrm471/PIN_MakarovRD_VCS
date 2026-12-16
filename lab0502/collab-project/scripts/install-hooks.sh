#!/bin/bash

echo "📦 Установка Git Hooks..."

# Копируем хуки из каталога .githooks в .git/hooks
if [ -d ".githooks" ]; then
    cp .githooks/* .git/hooks/
    chmod +x .git/hooks/*
    echo "✅ Хуки установлены."
else
    echo "❌ Каталог .githooks не найден."
    exit 1
fi
