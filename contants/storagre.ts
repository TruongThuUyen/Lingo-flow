const STORAGE_KEY = {
  LANGUAGE_COOKIE_NAME: 'locale',
  USER_TOKEN: process.env.NODE_ENV === 'production' ? '__Host-USER_TOKEN' : 'USER_TOKEN',
};

export { STORAGE_KEY };
