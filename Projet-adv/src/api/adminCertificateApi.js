import { toFormData } from "./formData";
import httpClient from "./httpClient";

export const adminCertificateApi = {
  generateCertificate: async (payload) => {
    const { data } = await httpClient.post("/admin/certificates/generate", payload);
    return data;
  },

  uploadCertificatePdf: async (id, pdf) => {
    const { data } = await httpClient.patch(
      `/admin/certificates/${id}/upload-pdf`,
      toFormData({ fileField: "pdf", file: pdf })
    );
    return data;
  },
};
