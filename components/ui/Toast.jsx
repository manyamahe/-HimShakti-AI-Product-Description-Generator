/**
 * Toast Component
 * @param {string} message
 */

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-5 right-5 bg-green-600 text-white px-5 py-3 rounded-lg shadow-lg">
      {message}
    </div>
  );
}