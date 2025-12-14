export default function Notification({ message, messageGood }) {
  // Define base classes for the notification container
  const baseClasses =
    "flex items-center justify-center fixed top-4 inset-x-0 mx-auto z-1000 p-4 rounded-lg shadow-xl transform transition-all duration-300 border text-center";

  // Define dynamic classes based on messageGood prop
  const dynamicClasses = messageGood
    ? "bg-green-700/80 text-white border-green-400"
    : "bg-red-700/70 text-white border-red-400";

  return (
    <div
      className={`${baseClasses} ${dynamicClasses}`}
      style={{ maxWidth: "400px" }}
    >
      <p className="font-semibold">{message}</p>
    </div>
  );
}
