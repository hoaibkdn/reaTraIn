import { create } from "zustand";
import { shallow } from "zustand/shallow";
import { persist, devtools, subscribeWithSelector } from "zustand/middleware";

interface Product {
  id: string | number;
  [key: string]: unknown;
}

interface ProductsData {
  [key: string]: Product;
}

interface ProductsState {
  products: Product[];
  ids: (string | number)[];
  productsData: ProductsData;
  setIds: (ids: (string | number)[]) => void;
  setProductsData: (products: Product[]) => void;
  setProducts: (products: Product[]) => void;
}

const useProductsStore = create<ProductsState>()(
  devtools(
    persist(
      subscribeWithSelector((set) => ({
        products: [],
        ids: [],
        productsData: {},
        setProducts: (products: Product[]) => set({ products }),
        setProductsData: (products: Product[]) => {
          const ids: (string | number)[] = [];
          const productsData: ProductsData = {};
          products.forEach((product: Product) => {
            ids.push(product.id);
            productsData[product.id] = {
              ...product,
              userId: product.id,
            };
          });
          set({ productsData, ids });
        },
        setIds: (ids: (string | number)[]) => set({ ids }),
      })),
      {
        name: "products",
        partialize: (state) => ({
          products: state.products,
        }),
      }
    )
  )
);

export default useProductsStore;
export { shallow };

