import { ProductState, ProductAction, ProductActionType } from './types';

export const productReducer = (state: ProductState, action: ProductAction): ProductState => {
  switch (action.type) {
    case ProductActionType.ADD_PRODUCT:
      return {
        ...state,
        products: [...state.products, action.payload],
      };
    case ProductActionType.UPDATE_PRODUCT:
      return {
        ...state,
        products: state.products.map(p =>
          p.id === action.payload.id ? action.payload : p
        ),
      };
    case ProductActionType.DELETE_PRODUCT:
      return {
        ...state,
        products: state.products.filter(p => p.id !== action.payload),
      };
    default:
      return state;
  }
};