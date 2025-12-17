import { useRef, useState, useEffect, Suspense } from "react";
import { createPortal } from "react-dom";
import { MoreVertical } from "react-feather";
import ShareProduct from "../Customer/ShareProduct";
import SaveProduct from "../Save/SaveProduct";

export default function OptionsMenu({ product, options }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const [menuPos, setMenuPos] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (!open) return;
    // Position menu below the button
    const rect = buttonRef.current?.getBoundingClientRect();
    if (rect) {
      setMenuPos({
        top: rect.bottom + window.scrollY + 4,
        left: rect.right - 192 + window.scrollX, // 192px = menu width
      });
    }
    const handleClick = (e) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  const renderOption = (option) => {
    switch (option) {
      case "share":
        return (
          <ShareProduct
            product={product}
            businessName={product.businessName}
            popup
          />
        );
      case "save":
        return <SaveProduct product={product} popup />;
    }
  };

  return (
    <>
      <button
        ref={buttonRef}
        title="More options"
        className={`p-2 rounded-full hover:bg-gray-700`}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
      >
        <MoreVertical size={20} />
      </button>
      {open &&
        typeof window !== "undefined" &&
        createPortal(
          <div
            ref={menuRef}
            className={`absolute z-[99999] w-48 rounded-2xl min-h-[100px] shadow-lg bg-neutral-950`}
            style={{
              top: menuPos.top,
              left: menuPos.left,
            }}
          >
            {options.map((option) => (
              <div
                onClick={(e) => {
                  setOpen(false);
                  e.stopPropagation();
                }}
                key={option}
              >
                {renderOption(option)}
              </div>
            ))}
          </div>,
          window.document.body
        )}
    </>
  );
}
