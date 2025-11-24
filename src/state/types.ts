import { Product } from '../types/Product';

export interface ProductState {
  products: Product[];
}

export enum ProductActionType {
  ADD_PRODUCT = 'ADD_PRODUCT',
  UPDATE_PRODUCT = 'UPDATE_PRODUCT',
  DELETE_PRODUCT = 'DELETE_PRODUCT',
}

export type ProductAction =
  | { type: ProductActionType.ADD_PRODUCT; payload: Product }
  | { type: ProductActionType.UPDATE_PRODUCT; payload: Product }
  | { type: ProductActionType.DELETE_PRODUCT; payload: number }; // payload là id