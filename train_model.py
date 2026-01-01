import pandas as pd
import joblib
from sklearn.preprocessing import MinMaxScaler
from sklearn.neighbors import NearestNeighbors

def train_and_save():
    # 1. Load data
    try:
        df = pd.read_csv("houses.csv")
    except FileNotFoundError:
        print("Error: houses.csv not found!")
        return

    # 2. Deduplication Logic
    # Remove rows where the specs are identical
    initial_count = len(df)
    df = df.drop_duplicates(subset=["SquareFeet", "Beds", "Baths", "Garages"])
    
    # Remove rows where the image path is the same (different specs, same image)
    df = df.drop_duplicates(subset=["ImagePath"])
    
    print(f"Removed {initial_count - len(df)} duplicate records.")

    # 3. Save the CLEANED data for the app to use
    df.to_csv("houses_cleaned.csv", index=False)

    # 4. Prepare Features
    features = df[["SquareFeet", "Beds", "Baths", "Garages"]]
    scaler = MinMaxScaler()
    scaled_features = scaler.fit_transform(features)

    # 5. Apply Feature Importance (Weights)
    # Order: [SqFt, Beds, Baths, Garages]
    # We prioritize Beds and Baths so 1-bed houses don't show up for 3-bed requests.
    weights = [1.0, 4.0, 3.0, 2.0]
    weighted_features = scaled_features * weights

    # 6. Train Model
    # We set n_neighbors higher so we can filter duplicates in real-time if needed
    model = NearestNeighbors(n_neighbors=10, metric="euclidean")
    model.fit(weighted_features)

    # 7. Save Assets
    joblib.dump(model, 'house_model.pkl')
    joblib.dump(scaler, 'scaler.pkl')
    joblib.dump(weights, 'weights.pkl')
    
    print(f"Success! Model trained on {len(df)} unique blueprints.")

if __name__ == "__main__":
    train_and_save()