from sqlalchemy import create_engine
<<<<<<< HEAD
<<<<<<< HEAD
from sqlalchemy.orm import sessionmaker, DeclarativeBase

from .config import settings

engine = create_engine(settings.DATABASE_URL, echo=False)
=======
=======
>>>>>>> b944a8533938cd847ed056f594ee37b5f49d8f25
from sqlalchemy.orm import DeclarativeBase, sessionmaker
from dotenv import load_dotenv
import os

load_dotenv()

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://transitops_user:Admin@123@localhost:5432/transitops",
)

engine = create_engine(DATABASE_URL, pool_pre_ping=True)

<<<<<<< HEAD
>>>>>>> 7cca2e5b58475873991b06752fbd26735e668df1
=======
>>>>>>> b944a8533938cd847ed056f594ee37b5f49d8f25
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


class Base(DeclarativeBase):
    pass


def get_db():
<<<<<<< HEAD
<<<<<<< HEAD
=======
    """Dependency that yields a database session and closes it after use."""
>>>>>>> 7cca2e5b58475873991b06752fbd26735e668df1
=======
    """Dependency that yields a database session and closes it after use."""
>>>>>>> b944a8533938cd847ed056f594ee37b5f49d8f25
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
