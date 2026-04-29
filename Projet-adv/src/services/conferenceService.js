import { agendaApi } from "../api/agendaApi";
import { conferenceApi } from "../api/conferenceApi";
import { speakerApi } from "../api/speakerApi";
import { themeApi } from "../api/themeApi";

export const conferenceService = {
  getHomeOverview: async () => {
    const [conferenceResponse, speakersResponse, agendaResponse] = await Promise.all([
      conferenceApi.getActiveConference(),
      speakerApi.getSpeakers(),
      agendaApi.getAgenda(),
    ]);

    return {
      conference: conferenceResponse.data,
      speakers: speakersResponse.data,
      agenda: agendaResponse.data,
      featuredSpeakers: speakersResponse.data.slice(0, 3),
      upcomingSessions: agendaResponse.data.slice(0, 4),
    };
  },

  getProgramWorkspace: async (params = {}) => {
    const [agendaResponse, currentSessionResponse, themesResponse] = await Promise.all([
      agendaApi.getAgenda(params),
      agendaApi.getCurrentSession(params),
      themeApi.getThemes(params),
    ]);

    return {
      conference: agendaResponse.conference,
      sessions: agendaResponse.data,
      currentSession: currentSessionResponse.data,
      themes: themesResponse.data,
    };
  },

  getSpeakerDirectory: async (params = {}) => {
    const response = await speakerApi.getSpeakers(params);

    return {
      conference: response.conference,
      speakers: response.data,
    };
  },
};
