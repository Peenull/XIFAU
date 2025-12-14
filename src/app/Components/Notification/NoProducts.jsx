import { profWord } from "@/app/functions/ProfWord";
import { Inbox } from "react-feather";

export default function NoProducts({ category, message }) {
  return (
    <div className="flex flex-col items-center justify-center text-center text-neutral-600 dark:text-neutral-500 h-64">
      <Inbox
        size={48}
        className="mb-4 text-neutral-600 dark:text-neutral-500"
      />
      <h2 className="text-2xl font-bold mb-2 text-black dark:text-white">
        No Products Found
      </h2>
      <p className="text-neutral-600 dark:text-neutral-500">
        There are currently no products available in the{" "}
        {category !== "all" ? `"${profWord(category)}"` : ""} category.
      </p>
      <p className="text-neutral-600 dark:text-neutral-500">{message}</p>
    </div>
  );
}
