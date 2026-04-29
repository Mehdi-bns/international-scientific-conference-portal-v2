import httpClient from "./httpClient";

export const dashboardApi = {
  getDashboardStats: async (params = {}) => {
    const { data } = await httpClient.get("/admin/dashboard/stats", { params });
    return data;
  },
};
