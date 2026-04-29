import { certificateApi } from "../api/certificateApi";

export const certificateService = {
  verifyCertificate: ({ certificateId, verificationCode }) =>
    certificateApi.checkCertificate({
      certificateId,
      verificationCode,
    }),
};
