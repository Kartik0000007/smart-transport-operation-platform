from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import engine, Base
from .routers import auth, fleet, drivers, trips, fuel, maintenance, dashboard

app = FastAPI(
    title="TransitOps API",
    description="Smart Fleet Management Platform Backend",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(dashboard.router)
app.include_router(fleet.router)
app.include_router(drivers.router)
app.include_router(trips.router)
app.include_router(fuel.router)
app.include_router(maintenance.router)


@app.on_event("startup")
def on_startup():
    Base.metadata.create_all(bind=engine)


@app.get("/")
def root():
    return {"message": "TransitOps API is running", "docs": "/docs"}
