import { computed, reactive, readonly } from "vue";
import { type Role, User } from "../model/user.model";

const STORAGE_KEY = "mini-ecommerce-user";

type PersistedUser = {
  id: number | string;
  username: string;
  email: string;
  role: Role;
};

const state = reactive({
  currentUser: null as User | null
});

function persistUser(): void {
  if (!state.currentUser) {
    localStorage.removeItem(STORAGE_KEY);
    return;
  }

  const payload: PersistedUser = {
    id: state.currentUser.id,
    username: state.currentUser.username,
    email: state.currentUser.email,
    role: state.currentUser.role
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

function restoreUser(): void {
  const raw = localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return;
  }

  try {
    const parsed = JSON.parse(raw) as PersistedUser;
    state.currentUser = new User(parsed.id, parsed.username, parsed.email, parsed.role);
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function loginAsCustomer(): void {
  state.currentUser = new User(2, "cliente.demo", "cliente@demo.com", "CUSTOMER");
  persistUser();
}

function loginAsAdmin(): void {
  state.currentUser = new User(1, "admin.demo", "admin@demo.com", "ADMIN");
  persistUser();
}

function logout(): void {
  state.currentUser = null;
  persistUser();
}

function isAuthenticated(): boolean {
  return Boolean(state.currentUser);
}

function hasRole(role: Role): boolean {
  return state.currentUser?.role === role;
}

restoreUser();

export function useSessionStore() {
  return {
    state: readonly(state),
    currentUser: computed(() => state.currentUser),
    isAuthenticated: computed(() => Boolean(state.currentUser)),
    loginAsCustomer,
    loginAsAdmin,
    logout
  };
}

export const sessionStore = {
  state,
  loginAsCustomer,
  loginAsAdmin,
  logout,
  isAuthenticated,
  hasRole
};
