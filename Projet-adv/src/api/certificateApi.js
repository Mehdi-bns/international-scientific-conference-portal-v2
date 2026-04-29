import httpClient from "./httpClient";

export const certificateApi = {
  checkCertificate: async (params) => {
    const { data } = await httpClient.get("/certificates/check", { params });
    return data;
  },
};
