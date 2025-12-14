import { Edit } from "react-feather";

function EditProduct({ handleEdit, product, small = false }) {
  if (small) {
    return (
      <button
        title="Edit this Product"
        onClick={(e) => {
          e.stopPropagation();
          handleEdit(product);
        }}
        className={`p-2 flex items-center justify-center gap-2 font-semibold transition-colors duration-200 rounded-full bg-neutral-800/50 hover:bg-gray-700/80`}
      >
        <Edit size={16} />
      </button>
    );
  }

  return (
    <button
      className="flex-1 flex items-center justify-center gap-2 p-3  bg-blue-700 hover:bg-blue-600 cursor-pointer rounded-lg text-white font-semibold transition-colors shadow w-full"
      onClick={() => handleEdit(product)}
    >
      <Edit size={18} />
      Update
    </button>
  );
}

export default EditProduct;
