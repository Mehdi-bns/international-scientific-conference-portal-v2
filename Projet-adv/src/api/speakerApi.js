import httpClient from "./httpClient";

export const speakerApi = {
  getSpeakers: async (params = {}) => {
    const { data } = await httpClient.get("/speakers", { params });
    return data;
  },

  getSpeakerById: async (id) => {
    const { data } = await httpClient.get(`/speakers/${id}`);
    return data;
  },
};
