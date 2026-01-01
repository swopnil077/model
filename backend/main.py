from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
import pandas as pd
import joblib
import numpy as np
from typing import List, Optional
import os

app = FastAPI(title="House Blueprint Finder API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve static files (blueprint images)
app.mount("/images", StaticFiles(directory="../images"), name="images")

# Pydantic models
class HouseSpecs(BaseModel):
    square_feet: int
    beds: int
    baths: float
    garages: int

class HouseResult(BaseModel):
    square_feet: int
    beds: int
    baths: float
    garages: int
    image_path: str
    similarity_score: float

# Global variables for ML assets
model = None
scaler = None
weights = None
df = None

@app.on_event("startup")
def load_ml_assets():
    global model, scaler, weights, df
    try:
        model = joblib.load('../house_model.pkl')
        scaler = joblib.load('../scaler.pkl') 
        weights = joblib.load('../weights.pkl')
        df = pd.read_csv("../houses_cleaned.csv")
        print("ML assets loaded successfully")
    except Exception as e:
        print(f"Error loading ML assets: {e}")

@app.get("/")
async def root():
    return {"message": "House Blueprint Finder API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "model_loaded": model is not None}

@app.post("/find-houses", response_model=List[HouseResult])
async def find_similar_houses(specs: HouseSpecs, limit: int = 5):
    if model is None or scaler is None or df is None:
        raise HTTPException(status_code=500, detail="ML model not loaded")
    
    try:
        # Prepare input data
        input_data = np.array([[specs.square_feet, specs.beds, specs.baths, specs.garages]])
        input_scaled = scaler.transform(input_data)
        
        # Find similar houses
        distances, indices = model.kneighbors(input_scaled, n_neighbors=min(limit, len(df)))
        
        results = []
        for i, idx in enumerate(indices[0]):
            house = df.iloc[idx]
            results.append(HouseResult(
                square_feet=int(house['SquareFeet']),
                beds=int(house['Beds']),
                baths=float(house['Baths']),
                garages=int(house['Garages']),
                image_path=house['ImagePath'],
                similarity_score=float(1 / (1 + distances[0][i]))  # Convert distance to similarity
            ))
        
        return results
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error finding houses: {str(e)}")

@app.get("/houses")
async def get_all_houses():
    if df is None:
        raise HTTPException(status_code=500, detail="Data not loaded")
    
    return df.to_dict('records')

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)