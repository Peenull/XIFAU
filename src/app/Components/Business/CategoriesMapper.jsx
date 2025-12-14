import { profWord } from "@/app/functions/ProfWord";

function CategoriesMapper({
  categories,
  changeCurrentCategory,
  currentCategory,
}) {
  return (
    <div className="w-full bg-white dark:bg-neutral-950 p-2 rounded-md md:hidden overflow-x-auto">
      {categories && (
        <div className="flex gap-1 whitespace-nowrap">
          <button
            key="all"
            onClick={() => changeCurrentCategory("all")}
            className={`w-fit flex items-center gap-2 px-5 py-2 rounded-md text-sm font-medium bg-neutral-50/5 ${
              currentCategory === "all"
                ? "bg-blue-50 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400"
                : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`}
          >
            All
          </button>
          {categories?.map((category) => (
            <button
              key={category}
              onClick={() => changeCurrentCategory(category)}
              className={`w-fit flex items-center gap-2 px-5 py-2 rounded-md text-sm font-medium bg-neutral-50/5 ${
                currentCategory === category
                  ? "bg-blue-50 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400"
                  : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              {profWord(category)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default CategoriesMapper;
