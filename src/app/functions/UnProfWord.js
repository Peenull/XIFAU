import { Loader } from "react-feather";

export const UnProfWord = (word) => {
  if (word) {
    return word?.replace(/\s+/g, "-").toLowerCase();
  }
  return <Loader className="animate-pulse" />;
};
