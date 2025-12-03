import os
import pickle
import numpy as np
import faiss
from sentence_transformers import SentenceTransformer


class HybridModel:
    def __init__(
        self,
        model_path="../models/hybrid/faiss_index.bin",
        mapping_path="../models/hybrid/id_mapping.pkl",
        embed_model="all-MiniLM-L6-v2",
        audio_feature_dim=8
    ):

        self.model_path = model_path
        self.mapping_path = mapping_path
        self.audio_feature_dim = audio_feature_dim

        # ------- Load embedder -------
        self.embedder = SentenceTransformer(embed_model)

        # ------- Load FAISS index -------
        if not os.path.exists(self.model_path):
            raise FileNotFoundError(
                f"Missing FAISS index at {self.model_path}")
        self.index = faiss.read_index(self.model_path)

        # Index metric
        try:
            self.metric = self.index.metric_type
        except:
            self.metric = faiss.METRIC_INNER_PRODUCT

        # ------- Load mapping -------
        if not os.path.exists(self.mapping_path):
            raise FileNotFoundError(
                f"Missing id_mapping.pkl at {self.mapping_path}")

        with open(self.mapping_path, "rb") as f:
            self.mapping = pickle.load(f)

        # Canonical representative fields
        self.canonical_count = self.mapping["canonical_count"]
        self.canonical_titles = self.mapping["canonical_titles"]
        self.canonical_types = self.mapping["canonical_types"]
        self.variants = self.mapping["variants"]
        self.meta = self.mapping["canonical_meta"]

        # For fallback lookups
        self.movies = self.mapping["movies"]
        self.music = self.mapping["music"]
        self.movie_count = self.mapping["movie_count"]
        self.music_count = self.mapping["music_count"]

        self.faiss_dim = self.index.d
        print(
            f"[HybridModel] Loaded canonical FAISS index, dim={self.faiss_dim}")

        # compute popularity/year ranges for normalization
        pops = [v.get("popularity", 0) for v in self.meta.values()]
        years = [v.get("year") for v in self.meta.values() if v.get("year")]

        self.max_pop = max(pops) if pops else 1.0
        self.min_year = min(years) if years else 1900
        self.max_year = max(years) if years else 2024

    # --------------------------------------------------------------------
    # Embedding creation (same as training)
    # --------------------------------------------------------------------
    def encode_query(self, text: str):
        text_emb = self.embedder.encode(text).astype("float32")

        norm = np.linalg.norm(text_emb)
        if norm != 0:
            text_emb /= norm

        audio_pad = np.zeros(self.audio_feature_dim, dtype="float32")
        final_emb = np.concatenate([text_emb, audio_pad])

        assert final_emb.shape[0] == self.faiss_dim, \
            f"Vector mismatch — expected {self.faiss_dim}, got {final_emb.shape[0]}"

        return final_emb

    # --------------------------------------------------------------------
    # Convert FAISS score to similarity (if metric=L2)
    # --------------------------------------------------------------------
    def _to_similarity(self, d):
        if self.metric == faiss.METRIC_INNER_PRODUCT:
            return float(d)
        else:
            return 1.0 / (1.0 + float(d))

    # --------------------------------------------------------------------
    # Rerank by popularity + recency
    # --------------------------------------------------------------------
    def _rerank(self, items):
        alpha = 0.75  # semantic score
        beta = 0.20   # popularity
        gamma = 0.05  # recency

        # normalize semantic sims
        sims = np.array([it["sim"] for it in items])
        if sims.max() > sims.min():
            sims_norm = (sims - sims.min()) / (sims.max() - sims.min())
        else:
            sims_norm = sims

        for i, item in enumerate(items):
            meta = self.meta.get(item["cid"], {})
            pop = meta.get("popularity", 0) / (self.max_pop or 1)
            year = meta.get("year")
            rec = 0
            if year:
                rec = (year - self.min_year) / \
                    (self.max_year - self.min_year + 1e-9)

            item["final_score"] = alpha * \
                sims_norm[i] + beta * pop + gamma * rec

        return sorted(items, key=lambda x: x["final_score"], reverse=True)

    # --------------------------------------------------------------------
    # MAIN SEARCH METHOD
    # --------------------------------------------------------------------
    def search(self, query: str, top_k=10, include_variants=False):

        q_vec = self.encode_query(query)
        q_vec = np.array([q_vec], dtype="float32")

        # ask more results first for rerank diversity
        request_k = min(self.canonical_count, top_k * 3)

        D, I = self.index.search(q_vec, request_k)
        D = D[0]
        I = I[0]

        results = []
        for score, cid in zip(D, I):
            cid = int(cid)
            if cid < 0 or cid >= self.canonical_count:
                continue

            title = self.canonical_titles[cid]
            typ = self.canonical_types[cid]

            results.append({
                "cid": cid,
                "title": title,
                "type": typ,
                "sim": self._to_similarity(score),
            })

        # rerank
        results = self._rerank(results)

        # keep only top_k canonical items
        results = results[:top_k]

        # expand variants if requested
        if include_variants:
            for r in results:
                r["variants"] = self._expand_variants(r["cid"])

        final_output = []
        for r in results:
            cid = r["cid"]
            meta = self.meta.get(cid, {})

            final_output.append({
                "cid": cid,
                "title": r["title"],
                "type": r["type"],

                # UI expects this
                "score": round(float(r["final_score"]), 4),
                "confidence": round(float(r["final_score"]), 4),

                # Metadata
                "year": meta.get("year"),
                "genre": None,
                "artist": None,
                "duration": None,

                # Expand variants only if asked
                "variants": r.get("variants", [])
            })

        return final_output

    # --------------------------------------------------------------------
    # EXPAND VARIANTS (optional, for frontend)
    # --------------------------------------------------------------------
    def _expand_variants(self, cid):
        out = []

        for global_idx in self.variants.get(cid, []):
            if global_idx < self.movie_count:
                title = self.movies[global_idx]
                typ = "movie"
            else:
                idx = global_idx - self.movie_count
                if idx < len(self.music):
                    title = self.music[idx]
                else:
                    title = "Unknown track"
                typ = "music"

            out.append({
                "global_idx": int(global_idx),
                "title": title,
                "type": typ
            })

        return out

    # --------------------------------------------------------------------
    # Similar items: search using the title itself but exclude exact match
    # --------------------------------------------------------------------
    def recommend_similar(self, item_title: str, top_k=10):
        # Regular search works since canonical index already dedupes
        return self.search(item_title, top_k=top_k)


# --------------------------------------------------------------------
# Self-test
# --------------------------------------------------------------------
if __name__ == "__main__":
    try:
        model = HybridModel()
        print("[OK] Loaded!")

        print("\nQuery test:")
        res = model.search("interstellar sci-fi space adventure", top_k=5)
        for r in res:
            print(r)

        print("\nSimilar test:")
        res2 = model.recommend_similar("Shape of You", top_k=5)
        for r in res2:
            print(r)

    except Exception as e:
        print("[ERROR]", e)
