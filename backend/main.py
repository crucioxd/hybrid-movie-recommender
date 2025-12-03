from fastapi import FastAPI, Query as FastAPIQuery
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
from src.hybrid_model import HybridModel

app = FastAPI()

# CORS for all origins (frontend-friendly)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model
model = HybridModel(
    model_path="models/hybrid/faiss_index.bin",
    mapping_path="models/hybrid/id_mapping.pkl"
)


# --------------------------------------------------
# Request model
# --------------------------------------------------
class QueryInput(BaseModel):
    query: str
    top_k: int = 10
    include_variants: bool = False


# --------------------------------------------------
# MAIN SEARCH ENDPOINT
# --------------------------------------------------
@app.post("/search")
def search(req: QueryInput):
    q = req.query.strip()
    top_k = max(1, min(req.top_k, 50))  # hard safety limit
    results = model.search(q, top_k, include_variants=req.include_variants)
    return {"results": results}


# --------------------------------------------------
# SIMILAR ITEMS
# --------------------------------------------------
@app.post("/similar")
def similar(req: QueryInput):
    q = req.query.strip()
    top_k = max(1, min(req.top_k, 50))
    results = model.recommend_similar(q, top_k)
    return {"results": results}


# --------------------------------------------------
# MOVIE-ONLY
# --------------------------------------------------
@app.post("/recommend/movie")
def recommend_movie(req: QueryInput):
    results = model.search(req.query, req.top_k)
    filtered = [r for r in results if r["type"] == "movie"]
    return {"results": filtered}


# --------------------------------------------------
# MUSIC-ONLY
# --------------------------------------------------
@app.post("/recommend/music")
def recommend_music(req: QueryInput):
    results = model.search(req.query, req.top_k)
    filtered = [r for r in results if r["type"] == "music"]
    return {"results": filtered}


# --------------------------------------------------
# HYBRID (Movie + Music)
# --------------------------------------------------
@app.post("/recommend/hybrid")
def recommend_hybrid(req: QueryInput):
    return {"results": model.search(req.query, req.top_k)}


# --------------------------------------------------
# CLEAN UNIFIED ENDPOINT
# --------------------------------------------------
@app.post("/recommend")
def recommend(
    req: QueryInput,
    type: Optional[str] = FastAPIQuery(
        "hybrid",
        enum=["movie", "music", "hybrid"],
        description="Recommendation type"
    )
):
    results = model.search(req.query, req.top_k)

    if type == "movie":
        results = [r for r in results if r["type"] == "movie"]
    elif type == "music":
        results = [r for r in results if r["type"] == "music"]

    return {"results": results}


# --------------------------------------------------
# ROOT ENDPOINT
# --------------------------------------------------
@app.get("/")
def root():
    return {"message": "Hybrid Movie-Music API Running!"}
