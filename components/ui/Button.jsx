/**
 * Button Component
 * @param {string} children
 * @param {function} onClick
 * @param {string} variant
 */

export default function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 rounded-lg bg-green-600 text-white"
    >
      {children}
    </button>
  );
}