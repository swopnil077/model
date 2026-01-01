# House Blueprint Finder

A full-stack application that helps users find house blueprints based on their specifications using machine learning.

## Architecture

- **Backend**: FastAPI (Python) with ML model for house recommendations
- **Frontend**: React + TypeScript + Vite with Tailwind CSS
- **ML Model**: K-Nearest Neighbors for finding similar houses

## Project Structure

```
├── backend/
│   ├── main.py              # FastAPI server
│   └── requirements.txt     # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API service layer
│   │   ├── types/          # TypeScript types
│   │   └── App.tsx         # Main app component
│   ├── package.json        # Node dependencies
│   └── vite.config.ts      # Vite configuration
├── blueprint_images/        # House blueprint images
├── house_model.pkl         # Trained ML model
├── scaler.pkl             # Feature scaler
├── weights.pkl            # Model weights
└── houses_cleaned.csv     # House dataset
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   venv\Scripts\activate  # On Windows
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Start the FastAPI server:
   ```bash
   python main.py
   ```

The backend will run on `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will run on `http://localhost:5173`

## Usage

1. Start both backend and frontend servers
2. Open your browser to `http://localhost:5173`
3. Enter your desired house specifications:
   - Square footage
   - Number of bedrooms
   - Number of bathrooms
   - Number of garages
4. Click "Find Similar Houses" to get recommendations
5. View the matching blueprints with similarity scores

## API Endpoints

- `GET /` - API root
- `GET /health` - Health check and model status
- `POST /find-houses` - Find similar houses based on specifications
- `GET /houses` - Get all houses in the database
- `GET /images/{image_path}` - Serve blueprint images

## Technologies Used

### Backend
- FastAPI - Modern Python web framework
- Scikit-learn - Machine learning library
- Pandas - Data manipulation
- Joblib - Model serialization
- Uvicorn - ASGI server

### Frontend
- React 18 - UI library
- TypeScript - Type safety
- Vite - Build tool and dev server
- Tailwind CSS - Utility-first CSS framework
- Axios - HTTP client
- Lucide React - Icon library

## Features

- Real-time house blueprint recommendations
- Interactive form with validation
- Responsive design for all devices
- Similarity scoring for recommendations
- Error handling and loading states
- Image fallbacks for missing blueprints