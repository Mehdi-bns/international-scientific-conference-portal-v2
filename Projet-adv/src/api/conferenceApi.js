import httpClient from "./httpClient";

export const conferenceApi = {
  getActiveConference: async () => {
    const { data } = await httpClient.get("/conference/active");
    return data;
  },
};
