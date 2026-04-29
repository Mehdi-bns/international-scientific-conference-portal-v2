import httpClient from "./httpClient";

export const submissionApi = {
  submitPaper: async ({ pdf, ...payload }) => {
    const formData = new FormData();

    Object.entries(payload).forEach(([key, value]) => {
      if (value === undefined || value === null) return;
      formData.append(key, Array.isArray(value) || typeof value === "object" ? JSON.stringify(value) : value);
    });

    if (pdf) {
      formData.append("pdf", pdf);
    }

    const { data } = await httpClient.post("/submit-paper", formData);
    return data;
  },

  getSubmissionStatus: async (params) => {
    const { data } = await httpClient.get("/submissions/status", { params });
    return data;
  },
};
