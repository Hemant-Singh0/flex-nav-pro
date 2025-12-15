export const fakeLogin = (email, password) => {
  if (!email || !password) return false;

  const name = email.split("@")[0];
  const validPassword = `${name}@123`;

  if (password === validPassword) {
    return {
      email,
      name,
      isAuth: true,
    };
  }

  return false;
};
