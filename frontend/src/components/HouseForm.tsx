import React, { useState } from 'react';
import { HouseSpecs } from '../types/house';
import { Search } from 'lucide-react';

interface HouseFormProps {
  onSubmit: (specs: HouseSpecs) => void;
  loading: boolean;
}

const HouseForm: React.FC<HouseFormProps> = ({ onSubmit, loading }) => {
  const [specs, setSpecs] = useState<HouseSpecs>({
    square_feet: 2000,
    beds: 3,
    baths: 2,
    garages: 1,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(specs);
  };

  const handleChange = (field: keyof HouseSpecs, value: string) => {
    setSpecs(prev => ({
      ...prev,
      [field]: field === 'baths' ? parseFloat(value) : parseInt(value)
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Find Your Perfect House Blueprint</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Square Feet
          </label>
          <input
            type="number"
            value={specs.square_feet}
            onChange={(e) => handleChange('square_feet', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            min="100"
            max="10000"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Bedrooms
          </label>
          <input
            type="number"
            value={specs.beds}
            onChange={(e) => handleChange('beds', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            min="1"
            max="10"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Bathrooms
          </label>
          <select
            value={specs.baths}
            onChange={(e) => handleChange('baths', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="1">1</option>
            <option value="1.5">1.5</option>
            <option value="2">2</option>
            <option value="2.5">2.5</option>
            <option value="3">3</option>
            <option value="3.5">3.5</option>
            <option value="4">4</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Garages
          </label>
          <input
            type="number"
            value={specs.garages}
            onChange={(e) => handleChange('garages', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            min="0"
            max="5"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        <Search size={20} />
        {loading ? 'Searching...' : 'Find Similar Houses'}
      </button>
    </form>
  );
};

export default HouseForm;