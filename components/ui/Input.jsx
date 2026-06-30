/**
 * Input Component
 * @param {string} placeholder
 * @param {string} value
 * @param {function} onChange
 */

export default function Input({
  placeholder,
  value,
  onChange,
}) {
  return (
    <input
      className="w-full border p-3 rounded-lg"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
}