import httpClient from "./httpClient";

export const registrationApi = {
  getRegistrations: async (params = {}) => {
    const { data } = await httpClient.get("/admin/registrations", { params });
    return data;
  },

  confirmRegistration: async (id) => {
    const { data } = await httpClient.patch(`/admin/registrations/${id}/confirm`);
    return data;
  },
};
