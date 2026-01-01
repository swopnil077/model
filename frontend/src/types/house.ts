export interface HouseSpecs {
  square_feet: number;
  beds: number;
  baths: number;
  garages: number;
}

export interface HouseResult {
  square_feet: number;
  beds: number;
  baths: number;
  garages: number;
  image_path: string;
  similarity_score: number;
}