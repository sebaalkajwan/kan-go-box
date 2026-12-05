import { create } from "zustand";
import { persist } from "zustand/middleware";

// ذاكرة مؤقتة للـ accessToken (تختفي عند إغلاق أو تحديث الصفحة)
let inMemoryAccessToken = "";

export function getMemoryAccessToken() {
  return inMemoryAccessToken;
}

export function setMemoryAccessToken(token) {
  inMemoryAccessToken = token || "";
}

const useAuthStore = create(
  persist(
    (set, get) => ({
      accessToken: "",
      refreshToken: "",
      user: null,

      setSession: ({ accessToken, refreshToken, user }) => {
        if (typeof accessToken === "string") {
          inMemoryAccessToken = accessToken;
        }

        set((state) => ({
          accessToken:
            typeof accessToken === "string" ? accessToken : state.accessToken,
          refreshToken:
            typeof refreshToken === "string" ? refreshToken : state.refreshToken,
          user:
            user !== undefined && user !== null
              ? typeof user === "object"
                ? { ...(state.user || {}), ...user }
                : user
              : state.user,
        }));
      },

      setAccessToken: (token) => {
        inMemoryAccessToken = token || "";
        set({ accessToken: token || "" });
      },

      updateUser: (userUpdates) =>
        set((state) => ({
          user:
            userUpdates && typeof userUpdates === "object"
              ? { ...(state.user || {}), ...userUpdates }
              : userUpdates,
        })),

      clearSession: () => {
        inMemoryAccessToken = "";
        set({
          accessToken: "",
          refreshToken: "",
          user: null,
        });
      },

      getRefreshToken: () => get().refreshToken || "",
    }),
    {
      name: "kango-auth",
      partialize: (state) => ({
        refreshToken: state.refreshToken,
        user: state.user,
      }),
    }
  )
);

export default useAuthStore;