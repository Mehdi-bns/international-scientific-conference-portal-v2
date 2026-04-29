export const toFormData = ({ fileField = "photo", file, payload = {} }) => {
  const formData = new FormData();

  Object.entries(payload).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      formData.append(key, value);
    }
  });

  if (file) {
    formData.append(fileField, file);
  }

  return formData;
};
