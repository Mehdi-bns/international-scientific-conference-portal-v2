import { submissionApi } from "../api/submissionApi";

export const submissionService = {
  submitPaper: (payload) => submissionApi.submitPaper(payload),

  findSubmissionStatus: ({ submissionId, email, paperTitle }) =>
    submissionApi.getSubmissionStatus({
      submissionId,
      email,
      paperTitle,
    }),
};
