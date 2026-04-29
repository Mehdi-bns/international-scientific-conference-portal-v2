import httpClient from "./httpClient";

export const themeApi = {
  getThemes: async (params = {}) => {
    const { data } = await httpClient.get("/themes", { params });
    return data;
  },
};
