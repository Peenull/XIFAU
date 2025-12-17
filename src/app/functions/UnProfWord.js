import SmallLoader from "../Components/General/SmallLoader";

export const UnProfWord = (word) => {
  if (word) {
    return word?.replace(/\s+/g, "-").toLowerCase();
  }
  return <SmallLoader />;
};
