import os

from dotenv import load_dotenv
from sqlalchemy import create_engine, text

load_dotenv()

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql+psycopg://turulus:turulus_dev_password@localhost:5432/turulus",
)

engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True,
)


def check_database() -> None:
    """Выполняет простой запрос, чтобы проверить доступность БД."""
    with engine.connect() as connection:
        connection.execute(text("SELECT 1"))
