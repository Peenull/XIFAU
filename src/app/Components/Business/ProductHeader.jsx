import { ArrowLeft, X } from "react-feather";

function ProductHeader({ headerText, onClose }) {
  return (
    <div className="border-b w-full">
      <div className="flex items-center py-2 md:hidden justify-between w-full">
        <div
          onClick={onClose}
          className="hover:bg-gray-700/80 p-2 rounded-full transition-colors"
        >
          <ArrowLeft />{" "}
        </div>

        <p className="text-neutral-300 font-semibold">{headerText}</p>
      </div>
      <div className="flex items-center  justify-between w-full px-3 sticky top-0 bg-black">
        <p className="text-neutral-300 font-semibold hidden md:block">
          {headerText}
        </p>
        <button
          onClick={onClose}
          className="hover:bg-neutral-600/50 transition-colors rounded-full p-2 border shadow hidden md:block"
        >
          <X size={22} />
        </button>
      </div>
    </div>
  );
}

export default ProductHeader;
