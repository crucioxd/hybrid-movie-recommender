import os
import pickle
import numpy as np
import faiss

from sentence_transformers import SentenceTransformer


class HybridModel:
    def __init__(self,
                 model_path="models/hybrid/faiss_index.bin",
                 mapping_path="models/hybrid/id_mapping.pkl",
                 embed_model="all-MiniLM-L6-v2",
                 audio_feature_dim=8):

        self.model_path = model_path
        self.mapping_path = mapping_path
        self.audio_feature_dim = audio_feature_dim

        # --- load text embedding model ---
        self.embedder = SentenceTransformer(embed_model)

        # --- load FAISS index ---
        if not os.path.exists(self.model_path):
            raise FileNotFoundError(
                f"FAISS index missing at {self.model_path}")
        self.index = faiss.read_index(self.model_path)

        # --- load ID mapping (movies + music) ---
        if not os.path.exists(self.mapping_path):
            raise FileNotFoundError(
                f"ID mapping missing at {self.mapping_path}")

        with open(self.mapping_path, "rb") as f:
            self.mapping = pickle.load(f)

        self.movie_count = self.mapping["movie_count"]
        self.music_count = self.mapping["music_count"]
        self.movie_titles = self.mapping["movies"]
        self.music_titles = self.mapping["music"]

        # expected vector dimension
        self.faiss_dim = self.index.d
        print(f"[HybridModel] FAISS index dimension d = {self.faiss_dim}")

    # ------------------------------------------------------------
    #  Create query embedding (MUST match training: text + audio)
    # ------------------------------------------------------------

    def encode_query(self, text: str):
        """
        Output vector MUST be exactly the same dimension FAISS was built with.
        Training pipeline:
            384-dim MiniLM text embedding (L2 normalized)
          + 8-dim audio feature padding
          = 392 dims total
        """

        # 1. Compute MiniLM embedding (384)
        text_emb = self.embedder.encode(text).astype("float32")

        # match training: L2 normalize
        norm = np.linalg.norm(text_emb)
        if norm != 0:
            text_emb /= norm

        # 2. Pad zeros for audio dims (8)
        audio_pad = np.zeros(self.audio_feature_dim, dtype="float32")

        # 3. Final hybrid embedding
        final_vec = np.concatenate([text_emb, audio_pad])

        # Dimension check
        assert final_vec.shape[0] == self.faiss_dim, \
            f"Expected {self.faiss_dim}, got {final_vec.shape[0]}"

        return final_vec

    # ------------------------------------------------------------
    #  Hybrid search
    # ------------------------------------------------------------

    def search(self, query: str, top_k=10):
        q_emb = self.encode_query(query)

        q_emb = np.array([q_emb], dtype="float32")  # faiss expects 2D

        D, I = self.index.search(q_emb, top_k)
        I = I[0]

        results = []
        for idx in I:
            if idx < self.movie_count:
                results.append({
                    "title": self.movie_titles[idx],
                    "type": "movie",
                    "idx": int(idx)
                })
            else:
                music_idx = idx - self.movie_count
                results.append({
                    "title": self.music_titles[music_idx],
                    "type": "music",
                    "idx": int(idx)
                })

        return results

    # ------------------------------------------------------------
    #  Recommend similar by item name
    # ------------------------------------------------------------

    def recommend_similar(self, item_title: str, top_k=10):
        return self.search(item_title, top_k)


# ------------------------------------------------------------
#  Utility: folder creation
# ------------------------------------------------------------

def ensure_hybrid_folders():
    os.makedirs("models/hybrid", exist_ok=True)
    return True


# ------------------------------------------------------------
#  SIMPLE TEST BLOCK (runs only when executed directly)
# ------------------------------------------------------------
# if __name__ == "__main__":
#     print("\n===== Hybrid Model Self-Test =====")

#     try:
#         model = HybridModel()
#         print("\nModel loaded successfully!\n")

#         query = "a larger than life sci-fi adventure with stunning visuals"
#         print(f"Running test search for:\n → '{query}'\n")

#         results = model.search(query, top_k=5)

#         print("Top 5 Results:")
#         for r in results:
#             print(f" • [{r['type']}] {r['title']} (index={r['idx']})")

#     except Exception as e:
#         print("\n[ERROR] Test failed:")
#         print(e)
if __name__ == "__main__":
    print("\n===== Hybrid Model Self-Test =====")

    try:
        model = HybridModel()
        print("[OK] Model loaded!")

        print("\n--- Music Query Test ---")
        results = model.search("calm acoustic guitar song", top_k=5)
        for r in results:
            print(f"{r['title']} ({r['type']})")

        print("\n--- Specific Song Similarity Test ---")
        results = model.recommend_similar("Shape of You", top_k=5)
        for r in results:
            print(f"{r['title']} ({r['type']})")

    except Exception as e:
        print("[ERROR]", e)
