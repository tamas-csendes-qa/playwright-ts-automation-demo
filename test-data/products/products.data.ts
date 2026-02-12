import rawProducts from './products.json';
import { Product } from './product.types';

export const products = 
  rawProducts satisfies Record<string, Product>;