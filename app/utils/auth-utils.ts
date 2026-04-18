import { AUTH_CREDS } from "../constants";

export const authService = {

  setToken(values: { jwt: string }) {
    if (typeof window !== "undefined") {
      localStorage.setItem(AUTH_CREDS, JSON.stringify(values));
    }
  },

  removeToken() {
    if (typeof window !== "undefined") {
      localStorage.removeItem(AUTH_CREDS);
    }
  },

  getToken() {
    if (typeof window !== "undefined") {
      const item = localStorage.getItem(AUTH_CREDS);
      if (item) {
        try {
          return JSON.parse(item);
        } catch (error) {
          console.error("Invalid JSON in AUTH_CREDS localStorage:", error);
          return null;
        }
      }
      return null; // no item found
    }
    return null; // not in browser
  },




  isAuthenticated() {
    if (typeof window !== "undefined") {
      return !!localStorage.getItem(AUTH_CREDS);
    }
    return false;
  }

};