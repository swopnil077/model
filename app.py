import streamlit as st
import pandas as pd
import joblib
import numpy as np
from PIL import Image

# --- Page Config ---
st.set_page_config(page_title="House Blueprint Finder", page_icon="🏠", layout="wide")

# --- Load Assets ---
@st.cache_resource
def load_ml_assets():
    try:
        model = joblib.load('house_model.pkl')
        scaler = joblib.load('scaler.pkl')
        weights = joblib.load('weights.pkl')
        df = pd.read_csv("houses_cleaned.csv")
        return model, scaler, weights, df
    except:
        return None, None, None, None

model, scaler, weights, df = load_ml_assets()

# --- UI Layout ---
st.markdown("<br>", unsafe_allow_html=True)
left, center, right = st.columns([1, 2, 1])

with center:
    st.title("🏠 Blueprint Finder Pro")
    st.write("Our model prioritizes your Bedroom and Bathroom requirements.")

    if model is None:
        st.error("Model files missing. Please run 'python train_model.py' first.")
    else:
        with st.form("search_form"):
            col1, col2 = st.columns(2)
            with col1:
                sqft = st.number_input("Square Feet", 300, 6000, 2000, 100)
                beds = st.slider("Min Bedrooms", 1, 5, 3)
            with col2:
                baths = st.selectbox("Bathrooms", [1.0, 1.5, 2.0, 2.5, 3.0, 4.0])
                garages = st.selectbox("Garages", [0, 1, 2, 3])
            
            submitted = st.form_submit_button("🔍 Find Unique Blueprints")

        if submitted:
            # 1. Process Input
            user_input = np.array([[sqft, beds, baths, garages]])
            user_scaled = scaler.transform(user_input)
            user_weighted = user_scaled * weights
            
            # 2. Get Neighbors
            distances, indices = model.kneighbors(user_weighted)

            st.divider()
            st.subheader("Top Matches")

            # 3. Display Results
            cols = st.columns(3)
            # We only show the top 6 results
            for i, idx in enumerate(indices[0][:6]):
                row = df.iloc[idx]
                with cols[i % 3]:
                    try:
                        img = Image.open(row["ImagePath"])
                        st.image(img, use_container_width=True)
                    except:
                        st.warning("Image not found")
                    
                    # Calculate a match percentage based on distance
                    match_val = max(0, 100 - (distances[0][i] * 100))
                    st.write(f"**Match Score: {match_val:.1f}%**")
                    st.caption(f"📏 {row['SquareFeet']} sqft | 🛏️ {row['Beds']} | 🚿 {row['Baths']}")
                    st.markdown("---")