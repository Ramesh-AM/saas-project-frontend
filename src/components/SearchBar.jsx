export default function SearchBar({
  value,
  onChange,
  placeholder = "Search..."
}) {
  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="
        w-full
        px-4
        py-2
        border
        rounded-lg
        focus:outline-none
        focus:ring-2
        focus:ring-blue-500
      "
    />
  );
}