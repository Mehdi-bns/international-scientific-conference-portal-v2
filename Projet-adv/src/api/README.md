# Backend API Contract

Frontend calls use `VITE_API_BASE_URL`, defaulting to `http://localhost:5000/api`.

Common success response: `{ success: true, data: ... }`.
Common error response: `{ success: false, message, details? }`.
Most public list endpoints also accept optional `conferenceId` as a query parameter.

## Public Endpoints

| Method | URL | Body / Query | Response |
| --- | --- | --- | --- |
| GET | `/conference/active` | none | `{ success, data: Conference }` |
| GET | `/themes` | query: `conferenceId?` | `{ success, data: Theme[], conference: { id, name } }` |
| GET | `/speakers` | query: `conferenceId?` | `{ success, data: Speaker[], conference: { id, name } }` |
| GET | `/speakers/:id` | path: speaker Mongo id | `{ success, data: Speaker }` |
| GET | `/agenda` | query: `conferenceId?` | `{ success, data: SessionView[], conference: { id, name } }` |
| GET | `/agenda/current` | query: `conferenceId?` | `{ success, data: SessionView \| null, message? }` |
| POST | `/submit-paper` | multipart: `themeId`, `paperTitle`, `abstract`, `authors`, `institution?`, `country?`, `pdfUrl?`, `pdf?` | `201 { success, data: { submissionId, paperTitle, status, submittedAt, theme } }` |
| GET | `/submissions/status` | query: `submissionId` or `email` + `paperTitle` | `{ success, data: { submissionId, paperTitle, status, reviewComment, submittedAt, theme } }` |
| GET | `/certificates/check` | query: `certificateId` or `verificationCode` | `{ success, data: { valid, certificateId, verificationCode, certificateType, status, issueDate, ownerName, conference } }` |

## Admin Endpoints

All admin endpoints are mounted under `/admin`.

| Method | URL | Body / Query | Response |
| --- | --- | --- | --- |
| GET | `/admin/dashboard/stats` | query: `conferenceId?` | `{ success, conference, stats }` |
| GET | `/admin/speakers` | query: `conferenceId?` | `{ success, data: Speaker[] }` |
| POST | `/admin/speakers` | multipart speaker fields + `photo?` | `201 { success, data: Speaker }` |
| PUT | `/admin/speakers/:id` | multipart speaker fields + `photo?` | `{ success, data: Speaker }` |
| DELETE | `/admin/speakers/:id` | none | `{ success, message }` |
| GET | `/admin/sessions` | query: `conferenceId?` | `{ success, data: Session[] }` |
| POST | `/admin/sessions` | JSON: `themeId`, `speakerId?`, `sessionTitle`, `startsAt`, `endsAt`, `room?`, `description?` | `201 { success, data: Session }` |
| PUT | `/admin/sessions/:id` | JSON session update fields | `{ success, data: Session }` |
| DELETE | `/admin/sessions/:id` | none | `{ success, message }` |
| GET | `/admin/submissions` | query: `conferenceId?` | `{ success, data: Submission[] }` |
| PATCH | `/admin/submissions/:id/status` | JSON: `status?`, `reviewComment?` | `{ success, data: Submission }` |
| GET | `/admin/registrations` | query: `conferenceId?` | `{ success, data: Registration[] }` |
| PATCH | `/admin/registrations/:id/confirm` | none | `{ success, data: Registration }` |
| POST | `/admin/certificates/generate` | JSON: `registrationIdRef` | `201 { success, data: Certificate }` |
| PATCH | `/admin/certificates/:id/upload-pdf` | multipart: `pdf` | `{ success, data: Certificate }` |

## Data Shapes

`SessionView` is the public agenda shape:

```js
{
  id,
  conferenceId,
  sessionTitle,
  startsAt,
  endsAt,
  room,
  description,
  theme: { id, code, label, description, displayOrder },
  speaker: { id, fullName, academicTitle, affiliation, country, topic, biography, photoUrl, email }
}
```

`Submit paper` authors must be an array with at least one author, exactly one corresponding author, unique `authorOrder` values, and each author needs `fullName` and `email`.
