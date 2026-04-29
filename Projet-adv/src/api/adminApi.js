import { adminCertificateApi } from "./adminCertificateApi";
import { adminSpeakerApi } from "./adminSpeakerApi";
import { adminSubmissionApi } from "./adminSubmissionApi";
import { dashboardApi } from "./dashboardApi";
import { registrationApi } from "./registrationApi";
import { sessionApi } from "./sessionApi";

export const adminApi = {
  ...dashboardApi,
  ...adminSpeakerApi,
  ...sessionApi,
  ...adminSubmissionApi,
  ...registrationApi,
  ...adminCertificateApi,
};
