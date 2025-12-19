import { ArrowLeft, X } from "react-feather";

function ProductHeader({ headerText, onClose }) {
  return (
    <header className="sticky top-0 z-20 w-full bg-black/95 backdrop-blur-md border-b border-gray-800">
      {/* Mobile Header */}
      <div className="flex items-center justify-between px-3 py-2 md:hidden">
        <button
          onClick={onClose}
          className="p-2 rounded-full hover:bg-gray-800 transition-colors"
        >
          <ArrowLeft size={20} className="text-white" />
        </button>
        <p className="text-white font-semibold text-sm">{headerText}</p>
      </div>

      {/* Desktop Header */}
      <div className="hidden md:flex items-center justify-between px-4 py-3">
        <p className="text-white font-semibold text-base">{headerText}</p>
        <button
          onClick={onClose}
          className="p-2 rounded-full hover:bg-gray-800 transition-colors border border-gray-700 shadow-sm"
        >
          <X size={22} className="text-white" />
        </button>
      </div>
    </header>
  );
}

export default ProductHeader;
