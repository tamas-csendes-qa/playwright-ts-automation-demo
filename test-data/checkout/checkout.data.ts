import rawData from './checkout.json';
import type { CheckoutData } from './checkout.types';

export const checkoutData =
  rawData satisfies Record<string, CheckoutData>;