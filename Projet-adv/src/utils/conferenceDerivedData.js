export const importantDates = [
  { label: "Abstract deadline", value: "15 May" },
  { label: "Acceptance notices", value: "31 May" },
  { label: "Camera-ready papers", value: "10 June" },
  { label: "Conference opening", value: "24 June" },
];

export const deriveConferenceChecklist = ({ hasSubmission = false, isRegistered = false } = {}) => [
  {
    label: "Create an attendee profile",
    done: isRegistered,
  },
  {
    label: "Submit research paper",
    done: hasSubmission,
  },
  {
    label: "Track review decision",
    done: false,
  },
  {
    label: "Download certificate after attendance",
    done: false,
  },
];
