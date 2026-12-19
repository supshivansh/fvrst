export type ProductCategory =
  | 'new-arrivals'
  | 'bottoms'
  | 't-shirt'
  | 'coldverse'
  | 'tank'
  | 'jewels'
  | 'winter-sale';

export interface Product {
  id: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  discountPercent?: number;
  soldOut?: boolean;
  category: ProductCategory;
  image: string;
  hoverImage: string;
  alt: string;
  sizes: string[];
  description: string;
  isNewArrival?: boolean;
  isJewelry?: boolean;
  isVideoStrip?: boolean;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  image: string;
  size: string;
  quantity: number;
}

export interface CategoryTile {
  id: string;
  label: string;
  category: ProductCategory;
  image: string;
  alt: string;
  href: string;
}

export interface ApparelMenuItem {
  label: string;
  category: ProductCategory;
  image: string;
  alt: string;
  href: string;
}

export interface LookbookFrame {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  productId: string;
}

export type InfoModalType =
  | null
  | 'track'
  | 'contact'
  | 'exchange'
  | 'account'
  | 'story'
  | 'privacy'
  | 'shipping'
  | 'terms'
  | 'contact-info'
  | 'checkout'
  | 'view-cart';
