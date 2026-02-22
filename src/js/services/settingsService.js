const SETTINGS_KEY = 'fintrackSettings';

const defaultSettings = {
  currency: 'INR',
  theme: 'light',
};

//Get all settings
export const getSettings = () => {
  const data = localStorage.getItem(SETTINGS_KEY);
  return data ? JSON.parse(data) : defaultSettings;
};

//save settings
export const saveSettings = (settings) => {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};

//update only currency
export const setCurrency = (currency) => {
  const settings = getSettings();
  settings.currency = currency;
  saveSettings(settings);
};

//get currency only
export const getCurrency = () => {
  return getSettings().currency;
};

//theme
export const setTheme = (theme) => {
  const settings = getSettings();
  settings.theme = theme;
  saveSettings(settings);
};

export const getTheme = () => getSettings().theme;
