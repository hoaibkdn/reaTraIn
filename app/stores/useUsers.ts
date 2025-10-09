import { create } from "zustand";

interface User {
  id: string;
  [key: string]: unknown;
}

interface UsersData {
  [key: string]: User;
}

interface UsersState {
  users: User[];
  ids: string[];
  usersData: UsersData;
  setIds: (ids: string[]) => void;
  setUsersData: (users: User[]) => void;
  setUsers: (users: User[]) => void;
}


const useUsers = create<UsersState>()((set) => ({
  users: [],
  ids: [],
  usersData: {},
  setUsers: (users: User[]) => set({ users }),
  setUsersData: (users: User[]) => {
    const ids: string[] = [];
    const usersData: UsersData = {};
    users.forEach((user: User) => {
      ids.push(user.id);
      usersData[user.id] = user;
    });
    set({ usersData, ids });
  },
  setIds: (ids: string[]) => set({ ids }),
}));

export default useUsers;
