import { create } from "zustand";
import { shallow } from "zustand/shallow";
import { persist, devtools, combine } from "zustand/middleware";
// import type { StateCreator } from "zustand";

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

// Slice creators for combine
const createUsersSlice = (set: any): UsersSlice => ({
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

const createProductsSlice = (set: any): ProductsSlice => ({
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
        userId: product.id,
      };
    });
    set({ productsData, productIds });
  },
  setProductIds: (ids: (string | number)[]) => set({ productIds: ids }),
});

// Combined store using combine middleware
const useAppStore = create<AppStore>()(
  devtools(
    persist(
      (set, get) => ({
        ...createUsersSlice(set),
        ...createProductsSlice(set),
      }),
      {
        name: "app-store",
        partialize: (state: any) => ({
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
export const useUsers = () => {
  const users = useAppStore((state) => state.users);
  const userIds = useAppStore((state) => state.userIds);
  const usersData = useAppStore((state) => state.usersData);
  const setUsers = useAppStore((state) => state.setUsers);
  const setUsersData = useAppStore((state) => state.setUsersData);
  const setUserIds = useAppStore((state) => state.setUserIds);

  return {
    users,
    userIds,
    usersData,
    setUsers,
    setUsersData,
    setUserIds,
  };
};

export const useProducts = () => {
  const products = useAppStore((state) => state.products);
  const productIds = useAppStore((state) => state.productIds);
  const productsData = useAppStore((state) => state.productsData);
  const setProducts = useAppStore((state) => state.setProducts);
  const setProductsData = useAppStore((state) => state.setProductsData);
  const setProductIds = useAppStore((state) => state.setProductIds);

  return {
    products,
    productIds,
    productsData,
    setProducts,
    setProductsData,
    setProductIds,
  };
};
