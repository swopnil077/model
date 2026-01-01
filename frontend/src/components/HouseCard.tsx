import React from 'react';
import { HouseResult } from '../types/house';
import { Home, Bed, Bath, Car } from 'lucide-react';

interface HouseCardProps {
  house: HouseResult;
}

const HouseCard: React.FC<HouseCardProps> = ({ house }) => {
  const imageUrl = `http://localhost:8000/images/${house.image_path.replace('images/', '')}`;
  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-w-16 aspect-h-12">
        <img
          src={imageUrl}
          alt={`House blueprint - ${house.square_feet} sq ft`}
          className="w-full h-48 object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://via.placeholder.com/400x300?text=Blueprint+Not+Available';
          }}
        />
      </div>
      
      <div className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Home className="text-blue-600" size={20} />
          <span className="text-lg font-semibold text-gray-800">
            {house.square_feet.toLocaleString()} sq ft
          </span>
        </div>
        
        <div className="grid grid-cols-3 gap-4 mb-3">
          <div className="flex items-center gap-1">
            <Bed className="text-gray-600" size={16} />
            <span className="text-sm text-gray-600">{house.beds} beds</span>
          </div>
          
          <div className="flex items-center gap-1">
            <Bath className="text-gray-600" size={16} />
            <span className="text-sm text-gray-600">{house.baths} baths</span>
          </div>
          
          <div className="flex items-center gap-1">
            <Car className="text-gray-600" size={16} />
            <span className="text-sm text-gray-600">{house.garages} garage</span>
          </div>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-500">
            Match: {(house.similarity_score * 100).toFixed(1)}%
          </span>
          <div className="w-full bg-gray-200 rounded-full h-2 ml-3">
            <div
              className="bg-blue-600 h-2 rounded-full"
              style={{ width: `${house.similarity_score * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HouseCard;