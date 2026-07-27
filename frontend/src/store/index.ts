import { createStore } from 'vuex';
import { productModule } from './modules/product.module';

export default createStore({
  modules: {
    product: productModule,
  },
});
