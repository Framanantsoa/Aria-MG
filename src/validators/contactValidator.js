import * as yup from 'yup';

export const contactSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required('contact.form.requiredError'),
  company: yup
    .string()
    .trim()
    .default(''),
  email: yup
    .string()
    .trim()
    .required('contact.form.requiredError')
    .email('contact.form.invalidEmail'),
  phone: yup
    .string()
    .trim()
    .default(''),
  country: yup
    .string()
    .trim()
    .default(''),
  message: yup
    .string()
    .trim()
    .required('contact.form.requiredError'),
});

export async function validateContactForm(formValues) {
  const errors = {};

  try {
    const data = await contactSchema.validate(formValues, { abortEarly: false });
    return { valid: true, data, errors };
  } catch (err) {
    if (err instanceof yup.ValidationError) {
      for (const issue of err.inner) {
        if (issue.path && !errors[issue.path]) {
          errors[issue.path] = issue.message;
        }
      }
    }
    return { valid: false, data: null, errors };
  }
}
