import * as yup from 'yup';

export const step1Schema = yup.object({
  service: yup
    .string()
    .trim()
    .oneOf(['dev', 'branding', 'marketing', 'ia'], 'quote.form.errors.serviceRequired')
    .required('quote.form.errors.serviceRequired'),
  description: yup
    .string()
    .trim()
    .required('quote.form.errors.descriptionRequired'),
});

export const step2Schema = yup.object({
  languages: yup
    .array()
    .of(yup.string())
    .min(1, 'quote.form.errors.languagesRequired')
    .required('quote.form.errors.languagesRequired'),
  otherLanguage: yup
    .string()
    .trim()
    .when('languages', {
      is: (langs) => Array.isArray(langs) && langs.includes('other'),
      then: (schema) => schema.required('quote.form.errors.otherLanguageRequired'),
      otherwise: (schema) => schema.default(''),
    }),
  details: yup
    .string()
    .trim()
    .default(''),
});

export const step3Schema = yup.object({
  name: yup
    .string()
    .trim()
    .required('quote.form.errors.nameRequired'),
  company: yup
    .string()
    .trim()
    .required('quote.form.errors.companyRequired'),
  email: yup
    .string()
    .trim()
    .required('quote.form.errors.emailRequired')
    .email('quote.form.errors.emailInvalid'),
  phone: yup
    .string()
    .trim()
    .required('quote.form.errors.phoneRequired')
    .test(
      'phone-format',
      'quote.form.errors.phoneInvalidFormat',
      (value) => {
        if (!value) return true; // optional field
        // Starts with + followed by 1 to 3 country digits (use ^\+\d{3} if strictly 3 digits),
        // allows spaces between digit groups, and forbids letters or other characters
        return /^\+\d{1,3}(?:[ ]?\d)+$/.test(value);
      }
    )
    .test(
      'phone-min-digits',
      'quote.form.errors.phoneMinLength',
      (value) => {
        if (!value) return true;
        const digitCount = value.replace(/\D/g, '').length;
        return digitCount >= 8 && digitCount <= 15;
      }
    ),
  country: yup
    .string()
    .trim()
    .default(''),
});

export const fullQuoteSchema = step1Schema.concat(step2Schema).concat(step3Schema);

function mapYupErrors(err) {
  const errors = {};
  if (err instanceof yup.ValidationError) {
    for (const issue of err.inner) {
      if (issue.path && !errors[issue.path]) {
        errors[issue.path] = issue.message;
      }
    }
  }
  return errors;
}

export async function validateQuoteStep(stepIndex, values) {
  const schemaMap = {
    1: step1Schema,
    2: step2Schema,
    3: step3Schema,
  };
  const schema = schemaMap[stepIndex];
  if (!schema) {
    return { valid: false, data: null, errors: {} };
  }

  try {
    const data = await schema.validate(values, { abortEarly: false });
    return { valid: true, data, errors: {} };
  } catch (err) {
    return { valid: false, data: null, errors: mapYupErrors(err) };
  }
}

export async function validateFullQuote(values) {
  try {
    const data = await fullQuoteSchema.validate(values, { abortEarly: false });
    return { valid: true, data, errors: {} };
  } catch (err) {
    return { valid: false, data: null, errors: mapYupErrors(err) };
  }
}
