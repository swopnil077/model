import { useState, useEffect } from 'react';
import HouseForm from './components/HouseForm';
import HouseCard from './components/HouseCard';
import { HouseSpecs, HouseResult } from './types/house';
import { houseApi } from './services/api';
import { AlertCircle, Home } from 'lucide-react';

function App() {
  const [houses, setHouses] = useState<HouseResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [apiStatus, setApiStatus] = useState<'checking' | 'connected' | 'error'>('checking');

  useEffect(() => {
    checkApiHealth();
  }, []);

  const checkApiHealth = async () => {
    try {
      await houseApi.healthCheck();
      setApiStatus('connected');
    } catch (err) {
      setApiStatus('error');
      setError('Unable to connect to the backend server. Please make sure it\'s running on port 8000.');
    }
  };

  const handleSearch = async (specs: HouseSpecs) => {
    setLoading(true);
    setError(null);
    
    try {
      const results = await houseApi.findSimilarHouses(specs, 6);
      setHouses(results);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to find similar houses. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Home className="text-blue-600" size={40} />
            <h1 className="text-4xl font-bold text-gray-800">House Blueprint Finder</h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find the perfect house blueprint based on your specifications. 
            Our AI-powered system will match you with similar designs from our database.
          </p>
        </div>

        {/* API Status */}
        {apiStatus === 'error' && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-2">
              <AlertCircle className="text-red-600" size={20} />
              <span className="text-red-800 font-medium">Backend Connection Error</span>
            </div>
            <p className="text-red-700 mt-1 text-sm">{error}</p>
          </div>
        )}

        {apiStatus === 'checking' && (
          <div className="text-center py-4">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p className="text-gray-600 mt-2">Connecting to backend...</p>
          </div>
        )}

        {apiStatus === 'connected' && (
          <>
            {/* Search Form */}
            <div className="max-w-2xl mx-auto mb-8">
              <HouseForm onSubmit={handleSearch} loading={loading} />
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 max-w-2xl mx-auto">
                <div className="flex items-center gap-2">
                  <AlertCircle className="text-red-600" size={20} />
                  <span className="text-red-800">{error}</span>
                </div>
              </div>
            )}

            {/* Results */}
            {houses.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                  Similar House Blueprints
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {houses.map((house, index) => (
                    <HouseCard key={index} house={house} />
                  ))}
                </div>
              </div>
            )}

            {/* Loading State */}
            {loading && (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                <p className="text-gray-600 mt-4">Finding similar houses...</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;