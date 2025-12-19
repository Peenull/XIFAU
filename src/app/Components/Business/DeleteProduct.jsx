import { useContext } from "react";
import { Trash2 } from "react-feather";
import { deleteDoc, doc } from "firebase/firestore";
import { removeImage } from "../../functions/RemoveImage";
import { db } from "../../../../lib/firebase";
import { States } from "../General/Director";

function DeleteProduct({
  small = false,
  product,
  businessName,
  onClose,
  onProductDeleted,
}) {
  const { notify, prompt } = useContext(States);

  const deleteProduct = async () => {
    const confirmed = await prompt({
      message: "Are you sure you want to delete this product?",
      type: "confirm",
      okText: "Yes",
      cancelText: "No",
    });
    if (!confirmed) return;
    const productRef = doc(
      db,
      `businesses/${businessName}/products/${product.id}`
    );
    try {
      await removeImage(product.imagePath);
      await deleteDoc(productRef);

      notify("Product deleted successfully.", true, 2000);
      if (typeof onProductDeleted === "function") {
        onProductDeleted({ id: product.id, ...product });
      }
      if (onClose) onClose();
    } catch (error) {
      if (error.code === "storage/object-not-found") {
        // If image not found, still delete the product from firestore
        await deleteDoc(productRef);
        notify("Product deleted successfully.", true, 2000);
        if (typeof onProductDeleted === "function") {
          onProductDeleted({ id: product.id, ...product });
        }
        if (onClose) onClose();
        return;
      }
      notify(`Error: ${error.code}`, false, 3000);
      console.error(error);
    }
  };

  if (small) {
    return (
      <button
        onClick={(e) => {
          e.stopPropagation();
          deleteProduct();
        }}
        className="text-danger hover:text-red-500 bg-neutral-800/50 hover:bg-gray-700/80 p-2 rounded-full transition-colors"
      >
        <Trash2 size={18} />
      </button>
    );
  }

  return (
    <button
      className="flex-1 flex items-center justify-center gap-2 p-3 bg-danger dark:bg-danger bg-red-600 hover:bg-red-500  cursor-pointer rounded-lg text-white font-semibold transition-colors w-full"
      onClick={deleteProduct}
    >
      <Trash2 size={18} />
      Delete
    </button>
  );
}

export default DeleteProduct;
