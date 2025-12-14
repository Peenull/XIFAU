export const compareDescriptions = (des1, des2) => {
  if (des1.length !== des2.length) return false;

  for (let i = 0; i < des1.length; i++) {
    if (des1[i] !== des2[i]) return false;
  }
  return true;
};
