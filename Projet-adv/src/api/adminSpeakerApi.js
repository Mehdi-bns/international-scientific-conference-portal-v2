import { toFormData } from "./formData";
import httpClient from "./httpClient";

export const adminSpeakerApi = {
  getSpeakers: async (params = {}) => {
    const { data } = await httpClient.get("/admin/speakers", { params });
    return data;
  },

  createSpeaker: async ({ photo, ...payload }) => {
    const { data } = await httpClient.post("/admin/speakers", toFormData({ file: photo, payload }));
    return data;
  },

  updateSpeaker: async (id, { photo, ...payload }) => {
    const { data } = await httpClient.put(`/admin/speakers/${id}`, toFormData({ file: photo, payload }));
    return data;
  },

  deleteSpeaker: async (id) => {
    const { data } = await httpClient.delete(`/admin/speakers/${id}`);
    return data;
  },
};
