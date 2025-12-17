import { profWord } from "@/app/functions/ProfWord";

function CategoriesMapper({
  categories,
  changeCurrentCategory,
  currentCategory,
}) {
  return (
    <div className="w-full  bg-neutral-950 p-2 rounded-md md:hidden overflow-x-auto">
      {categories && (
        <div className="flex gap-1 whitespace-nowrap">
          <button
            key="all"
            onClick={() => changeCurrentCategory("all")}
            className={`w-fit flex items-center gap-2 px-5 py-2 rounded-md text-sm font-medium bg-neutral-50/5 ${
              currentCategory === "all"
                ? "  bg-blue-900/40 text-blue-400"
                : "text-gray-300 hover:bg-gray-800"
            }`}
          >
            ALL
          </button>
          {categories?.map((category) => (
            <button
              key={category}
              onClick={() => changeCurrentCategory(category)}
              className={`w-fit flex items-center gap-2 px-5 py-2 rounded-md text-sm font-medium bg-neutral-50/5 ${
                currentCategory === category
                  ? "  bg-blue-900/40 text-blue-400"
                  : "text-gray-300 hover:bg-gray-800"
              }`}
            >
              {profWord(category, "all")}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default CategoriesMapper;
