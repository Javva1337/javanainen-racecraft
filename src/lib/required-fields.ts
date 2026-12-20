export function firstInvalidField(form: HTMLFormElement) {
  const invalidField = [
    ...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[required]"),
  ].find(
    (field) =>
      !field.value.trim() ||
      !field.validity.valid ||
      (field.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)),
  );
  return invalidField;
}
