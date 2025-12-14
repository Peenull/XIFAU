import { Loader } from "react-feather";

export default function SmallLoader() {
  return (
    <span className="flex items-center justify-center">
      <Loader className="animate-spin" />{" "}
    </span>
  );
}
