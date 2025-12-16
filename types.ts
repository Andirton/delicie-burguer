export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  imageAlt: string;
  imageUrl: string;
  isPopular?: boolean;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  text: string;
  rating: number;
}