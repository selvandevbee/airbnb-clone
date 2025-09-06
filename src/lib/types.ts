export type Review = {
  id: string;
  author: string;
  avatarUrl: string;
  date: string;
  rating: number;
  text: string;
};

export type Property = {
  id: string;
  title: string;
  description: string;
  location: string;
  pricePerNight: number;
  rating: number;
  images: string[];
  amenities: string[];
  host: {
    name: string;
    avatarUrl: string;
  };
  reviews: Review[];
  type: string;
  guests: number;
  bedrooms: number;
  beds: number;
  baths: number;
  coordinates: {
    lat: number;
    lng: number;
  };
};
