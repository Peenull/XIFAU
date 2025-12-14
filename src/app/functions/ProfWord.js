import SmallLoader from "../Components/General/SmallLoader";

export const profWord = (word, type = "first") => {
  if (word) {
    if (type == "first") {
      return (
        word?.charAt(0)?.toUpperCase() + word?.slice(1)?.replace(/-/g, " ")
      );
    } else if (type == "all") {
      return profWord(word, "first").toUpperCase();
    }
  }
  return <SmallLoader />;
};
