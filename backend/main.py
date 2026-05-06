from fastapi import FastAPI

app = FastAPI(title="Simple Backend API", description="A simple API for the coming soon page")

@app.get("/")
def read_root():
    return {"status": "ok", "message": "Backend is running!"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}
