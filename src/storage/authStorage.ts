import { storage }
from './mmkv';
const LOGIN_KEY =
  'isLoggedIn';
  const USER_KEY =
  'loggedInUser';

export const saveLoginState =
  (value: boolean) => {
    storage.set(
      LOGIN_KEY,
      value,
    );
};
export const getLoginState =
  () => {
    return storage.getBoolean(
      LOGIN_KEY,
    );
};
export const clearLoginState =
  () => {
    storage.remove(
      LOGIN_KEY,
    );
};
export const saveUser = (
  user: any,
) => {

  storage.set(
    USER_KEY,
    JSON.stringify(user)
  );
};

export const getUser = () => {

  const user =
    storage.getString(
      USER_KEY
    );

  return user
    ? JSON.parse(user)
    : null;
};

export const clearUser = () => {

  storage.remove(USER_KEY);
};