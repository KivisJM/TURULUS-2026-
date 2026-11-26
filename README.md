# TURULUS — стартовый проект

Первый этап: базовая структура frontend/backend, проверка API и подготовка PostgreSQL.

## Требования

- Python 3.11 или новее
- Docker Desktop (для запуска PostgreSQL)
- Современный браузер

## 1. Подготовка настроек

В корневой папке проекта создайте `.env` на основе `.env.example`.

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Linux/macOS:

```bash
cp .env.example .env
```

Для локальной разработки замените `change_this_password` на свой пароль в `.env`.

## 2. Запуск PostgreSQL

Из корневой папки проекта:

```bash
docker compose up -d db
```

Проверить контейнер:

```bash
docker compose ps
```

## 3. Установка backend

Откройте терминал в корневой папке проекта.

Windows PowerShell:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r backend/requirements.txt
```

Linux/macOS:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt
```

## 4. Запуск приложения

Из корневой папки:

```bash
uvicorn backend.main:app --reload
```

Откройте в браузере:

- Сайт: http://127.0.0.1:8000
- Проверка API: http://127.0.0.1:8000/api/health
- Проверка PostgreSQL: http://127.0.0.1:8000/api/health/db
- Документация API: http://127.0.0.1:8000/docs

Если PowerShell не разрешает активацию виртуального окружения, можно запустить `.venv\Scripts\python.exe -m pip install -r backend/requirements.txt`, а затем `.venv\Scripts\python.exe -m uvicorn backend.main:app --reload`.

## Что входит в этот этап

- адаптивная стартовая страница;
- демонстрационные карточки и фильтрация на JavaScript;
- FastAPI с проверочным endpoint;
- подключение SQLAlchemy к PostgreSQL;
- Docker Compose для локальной базы данных.

Пока каталог использует демонстрационные данные в `frontend/js/app.js`. На следующем этапе перенесём объекты в PostgreSQL и будем получать их через API.

## Важно

Не публикуйте `.env` и не используйте демонстрационный пароль в рабочем окружении.
