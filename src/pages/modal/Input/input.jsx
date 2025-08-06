

export const FloatingInput = ({ label, type = "text", id }) => (
  <div className="relative">
    <input
      type={type}
      id={id}
      required
      className="peer w-full pl-3 border-[1.8px] border-gray-400 text-gray-800 rounded-sm placeholder-transparent pt-5 pb-2 text-sm bg-transparent focus:outline-none focus:border-green-600"
      placeholder={label}
    />
    <label
      htmlFor={id}
      className="absolute left-3 top-2 text-[12px] text-gray-600 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-[12px] peer-focus:text-green-600 bg-white px-1"
    >
      {label}
    </label>
  </div>
);