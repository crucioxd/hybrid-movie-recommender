from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from src.hybrid_model import HybridModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = HybridModel(
    model_path="models/hybrid/faiss_index.bin",
    mapping_path="models/hybrid/id_mapping.pkl"
)


class Query(BaseModel):
    query: str
    top_k: int = 10


@app.post("/search")
def search(req: Query):
    return {"results": model.search(req.query, req.top_k)}


@app.post("/similar")
def similar(req: Query):
    return {"results": model.recommend_similar(req.query, req.top_k)}


# -------------------------------
# NEW ENDPOINT: Movie only
# -------------------------------
@app.post("/recommend/movie")
def recommend_movie(req: Query):
    results = model.search(req.query, req.top_k)
    movie_only = [r for r in results if r["type"] == "movie"]
    return {"results": movie_only}

# -------------------------------
# NEW ENDPOINT: Music only
# -------------------------------


@app.post("/recommend/music")
def recommend_music(req: Query):
    results = model.search(req.query, req.top_k)
    music_only = [r for r in results if r["type"] == "music"]
    return {"results": music_only}

# -------------------------------
# NEW ENDPOINT: Hybrid (movie + music)
# -------------------------------


@app.post("/recommend/hybrid")
def recommend_hybrid(req: Query):
    return {"results": model.search(req.query, req.top_k)}


@app.get("/")
def root():
    return {"message": "Hybrid API running!"}
