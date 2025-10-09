import { create } from "zustand";
import { shallow } from "zustand/shallow";
import { persist, devtools } from "zustand/middleware";
import type { StateCreator } from "zustand";

// Base interfaces
interface User {
  id: string;
  [key: string]: unknown;
}

interface Product {
  id: string | number;
  [key: string]: unknown;
}

interface UsersData {
  [key: string]: User;
}

interface ProductsData {
  [key: string]: Product;
}

// Slice interfaces
interface UsersSlice {
  users: User[];
  userIds: string[];
  usersData: UsersData;
  setUsers: (users: User[]) => void;
  setUsersData: (users: User[]) => void;
  setUserIds: (ids: string[]) => void;
}

interface ProductsSlice {
  products: Product[];
  productIds: (string | number)[];
  productsData: ProductsData;
  setProducts: (products: Product[]) => void;
  setProductsData: (products: Product[]) => void;
  setProductIds: (ids: (string | number)[]) => void;
}

// Combined store type
type AppStore = UsersSlice & ProductsSlice;

// Slice creators
const createUsersSlice: StateCreator<AppStore, [], [], UsersSlice> = (set) => ({
  users: [],
  userIds: [],
  usersData: {},
  setUsers: (users: User[]) => set({ users }),
  setUsersData: (users: User[]) => {
    const userIds: string[] = [];
    const usersData: UsersData = {};
    users.forEach((user: User) => {
      userIds.push(user.id);
      usersData[user.id] = user;
    });
    set({ usersData, userIds });
  },
  setUserIds: (ids: string[]) => set({ userIds: ids }),
});

const createProductsSlice: StateCreator<AppStore, [], [], ProductsSlice> = (set) => ({
  products: [],
  productIds: [],
  productsData: {},
  setProducts: (products: Product[]) => set({ products }),
  setProductsData: (products: Product[]) => {
    const productIds: (string | number)[] = [];
    const productsData: ProductsData = {};
    products.forEach((product: Product) => {
      productIds.push(product.id);
      productsData[product.id] = {
        ...product,
        userId: product.id
      };
    });
    set({ productsData, productIds });
  },
  setProductIds: (ids: (string | number)[]) => set({ productIds: ids }),
});

// Combined store
const useAppStore = create<AppStore>()(
  devtools(
    persist(
      (...args) => ({
        ...createUsersSlice(...args),
        ...createProductsSlice(...args),
      }),
      {
        name: "app-store",
        partialize: (state) => ({
          users: state.users,
          products: state.products,
        }),
      }
    )
  )
);

export default useAppStore;
export { shallow };

// Selector hooks for better performance
export const useUsers = () => useAppStore((state) => ({
  users: state.users,
  userIds: state.userIds,
  usersData: state.usersData,
  setUsers: state.setUsers,
  setUsersData: state.setUsersData,
  setUserIds: state.setUserIds,
}));

export const useProducts = () => useAppStore((state) => ({
  products: state.products,
  productIds: state.productIds,
  productsData: state.productsData,
  setProducts: state.setProducts,
  setProductsData: state.setProductsData,
  setProductIds: state.setProductIds,
}));
