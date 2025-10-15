export const calculateDate = (days) => {
  const now = new Date();
  const currentDay = now.getDate();
  const newDateNumber = currentDay + days; 
  now.setDate(newDateNumber); 
  const isoString = now.toISOString();
  const dateOnly = isoString.split("T")[0]; 
  return dateOnly;
};
