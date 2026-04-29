import httpClient from "./httpClient";

export const adminSubmissionApi = {
  getSubmissions: async (params = {}) => {
    const { data } = await httpClient.get("/admin/submissions", { params });
    return data;
  },

  updateSubmissionStatus: async (id, payload) => {
    const { data } = await httpClient.patch(`/admin/submissions/${id}/status`, payload);
    return data;
  },
};
