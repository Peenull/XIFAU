"use client";

import { useState, useEffect, useRef } from "react";

export default function Prompt({
  open,
  message = "",
  type = "confirm", // 'confirm' | 'input'
  onClose,
  onConfirm,
  onCancel,
  inputLabel = "",
  inputPlaceholder = "",
  okText = "OK",
  cancelText = "Cancel",
}) {
  const [inputValue, setInputValue] = useState("");
  const dialogRef = useRef(null);

  // Reset input when opened
  useEffect(() => {
    if (open) setInputValue("");
  }, [open]);

  // Click outside to cancel
  useEffect(() => {
    if (!open) return;
    const handleClick = (e) => {
      if (dialogRef.current && !dialogRef.current.contains(e.target)) {
        onCancel && onCancel();
        onClose && onClose();
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open, onCancel, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div
        ref={dialogRef}
        className="bg-neutral-950 rounded-xl shadow-lg p-6 w-full max-w-sm animate-fade-in relative z-50"
        style={{ minWidth: 320 }}
      >
        <div className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
          {message}
        </div>
        {type === "input" && (
          <div className="mb-4">
            {inputLabel && (
              <label className="block mb-1 text-sm text-gray-700 dark:text-gray-300">
                {inputLabel}
              </label>
            )}
            <input
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder={inputPlaceholder}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              autoFocus
            />
          </div>
        )}
        <div className="flex justify-end gap-2">
          <button
            className="px-4 py-2 rounded bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 font-semibold"
            onClick={() => {
              setInputValue("");
              onCancel && onCancel();
              onClose && onClose();
            }}
          >
            {cancelText}
          </button>
          <button
            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-500 font-semibold"
            onClick={() => {
              if (type === "input") {
                onConfirm && onConfirm(inputValue);
                setInputValue("");
              } else {
                onConfirm && onConfirm();
              }
              onClose && onClose();
            }}
          >
            {okText}
          </button>
        </div>
      </div>
    </div>
  );
}
