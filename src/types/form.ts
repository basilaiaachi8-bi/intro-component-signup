export interface FormValues {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export type FormErrors = Partial<Record<keyof FormValues, string>>;
