export const validateData = (email, password) => {
  const isEmailValid = /^[\w.-]+@([\w-]+\.)+[\w-]{2,4}$/.test(email);
  const isPasswordValid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(
    password
  );

  if (!isEmailValid) return "Oops! Email is not valid.";
  if (!isPasswordValid)
    return "Oops! Password is not strong enough. Use at least 8 characters with uppercase, lowercase, and a number.";

  return null;
};
