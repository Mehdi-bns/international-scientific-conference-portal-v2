import httpClient from "./httpClient";

export const agendaApi = {
  getAgenda: async (params = {}) => {
    const { data } = await httpClient.get("/agenda", { params });
    return data;
  },

  getCurrentSession: async (params = {}) => {
    const { data } = await httpClient.get("/agenda/current", { params });
    return data;
  },
};
