import { profWord } from "@/app/functions/ProfWord";
import EnterInput from "../General/EnterInput";

export default function ChoseCategory({
  categories,
  changeCurrentCategory,
  currentCategory,
}) {
  return (
    <div className="flex flex-col gap-2">
      <EnterInput
        value={currentCategory.toUpperCase()}
        type="text"
        setValue={changeCurrentCategory}
        label="Category"
        required
        placeHolder="Category for this record"
      />

      <div className="flex gap-2 items-center overflow-scroll bg-neutral-500/10 p-2 rounded-md">
        {!categories.includes("general") && (
          <div
            onClick={() => changeCurrentCategory("general")}
            className={`flex gap-2  bg-neutral-50/5 px-5 py-2 rounded-md ${
              currentCategory === "general"
                ? " bg-blue-900/40 text-blue-400"
                : " text-gray-300 hover:bg-gray-800"
            }`}
            key={"general"}
          >
            <label
              htmlFor={"general"}
              className={`flex gap-1 items-center  text-sm`}
            >
              GENERAL
            </label>
            <input
              checked={currentCategory === "general"}
              onChange={(e) => changeCurrentCategory(e.target.value)}
              id={"general"}
              name="category"
              type="radio"
              value={"general"}
            />
          </div>
        )}
        {categories.map((category) => (
          <div
            onClick={() => changeCurrentCategory(category)}
            className={`flex gap-2  bg-neutral-50/5 px-5 py-2 rounded-md ${
              currentCategory === category
                ? " bg-blue-900/40 text-blue-400"
                : " text-gray-300 hover:bg-gray-800"
            }`}
            key={category}
          >
            <label
              htmlFor={category}
              className={`flex gap-1 items-center text-sm whitespace-nowrap`}
            >
              {profWord(category, "all")}
            </label>
            <input
              onChange={(e) => changeCurrentCategory(e.target.value)}
              checked={currentCategory === category}
              id={category}
              name="category"
              type="radio"
              value={category}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
