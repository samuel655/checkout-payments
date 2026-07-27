import type { Product } from '../../types/product.types';
import { productService } from '../../services/product.service';

export interface ProductState {
  products: Product[];
  selectedProduct: Product | null;
  loading: boolean;
  error: string | null;
}

const state: ProductState = {
  products: [],
  selectedProduct: null,
  loading: false,
  error: null,
};

const getters = {
  allProducts: (state: ProductState): Product[] => state.products,
  selectedProduct: (state: ProductState): Product | null => state.selectedProduct,
  isLoading: (state: ProductState): boolean => state.loading,
  errorMessage: (state: ProductState): string | null => state.error,
};

const mutations = {
  SET_PRODUCTS(state: ProductState, products: Product[]): void {
    state.products = products;
  },
  SET_SELECTED_PRODUCT(state: ProductState, product: Product | null): void {
    state.selectedProduct = product;
  },
  SET_LOADING(state: ProductState, loading: boolean): void {
    state.loading = loading;
  },
  SET_ERROR(state: ProductState, error: string | null): void {
    state.error = error;
  },
};

const actions = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  async fetchProducts({ commit }: any): Promise<void> {
    commit('SET_LOADING', true);
    commit('SET_ERROR', null);
    try {
      const products = await productService.getAll();
      commit('SET_PRODUCTS', products);
    } catch {
      commit('SET_ERROR', 'Failed to load products');
    } finally {
      commit('SET_LOADING', false);
    }
  },

  async fetchProductById(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
    { commit }: any,
    id: string,
  ): Promise<void> {
    commit('SET_LOADING', true);
    commit('SET_ERROR', null);
    try {
      const product = await productService.getById(id);
      commit('SET_SELECTED_PRODUCT', product);
    } catch {
      commit('SET_ERROR', 'Failed to load product');
    } finally {
      commit('SET_LOADING', false);
    }
  },
};

export const productModule = {
  namespaced: true,
  state,
  getters,
  mutations,
  actions,
};
