import React from 'react'
import { Search } from 'lucide-react'

function SearchBox({
  className,
  value,
  onChange,
  placeholder,
  inputClass,
  inputPadding,
  name,
}) {
  return (
    <div
      className={`flex items-center w-full px-3 flex-1 border border-gray-200 rounded-md ${className || ''}`}
      style={{ backgroundColor: 'white' }}
    >
      <Search className="w-4 h-4 md:w-5 md:h-5 text-gray-400" />
      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`flex-1 w-full outline-none ml-2 md:ml-3 appearance-none text-sm md:text-base ${inputClass || ''} ${
          inputPadding ? inputPadding : 'py-2 md:py-[7px]'
        }`}
        style={{ backgroundColor: 'transparent' }}
      />
    </div>
  )
}

export default SearchBox;
