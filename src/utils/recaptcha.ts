// src/utils/recaptcha.ts
export function getRecaptchaSecretKey(): string {
  return process.env.NEXT_PUBLIC_RECAPTCHA_MODE === 'prod'
    ? process.env.RECAPTCHA_SECRET_KEY_PROD!
    : process.env.RECAPTCHA_SECRET_KEY_DEV!;
}
