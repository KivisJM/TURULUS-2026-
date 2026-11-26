from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from backend.database import check_database

BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"

app = FastAPI(
    title="TURULUS API",
    description="API туристического путеводителя TURULUS",
    version="0.1.0",
)

# Статические файлы интерфейса
app.mount("/css", StaticFiles(directory=FRONTEND_DIR / "css"), name="css")
app.mount("/js", StaticFiles(directory=FRONTEND_DIR / "js"), name="js")
app.mount("/assets", StaticFiles(directory=FRONTEND_DIR / "assets"), name="assets")


@app.get("/", include_in_schema=False)
def home():
    return FileResponse(FRONTEND_DIR / "index.html")


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "TURULUS API"}


@app.get("/api/health/db")
def database_health():
    """Проверяет соединение с PostgreSQL, не останавливая сервер при ошибке."""
    try:
        check_database()
        return {"status": "ok", "database": "connected"}
    except Exception as error:
        return {
            "status": "error",
            "database": "unavailable",
            "detail": str(error),
        }
