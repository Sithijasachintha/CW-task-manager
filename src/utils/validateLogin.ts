export type LoginValues = {
  username: string;
  password: string;
};

export function validateLogin(values: LoginValues): Partial<Record<keyof LoginValues, string>> {
  const errors: Partial<Record<keyof LoginValues, string>> = {};
  const username = values.username.trim();

  if (!username) {
    errors.username = "Username is required.";
  } else if (/\s/.test(values.username)) {
    errors.username = "Username cannot contain spaces.";
  } else if (username.length < 3) {
    errors.username = "Username must be at least 3 characters.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  } else if (values.password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }

  return errors;
}
