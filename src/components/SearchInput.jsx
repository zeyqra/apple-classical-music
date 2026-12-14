const SearchInput = () => {
  return (
    <div className="relative" ref={searchRef}>
      <input
        className="w-full border-2 border-zinc-300 p-1 block"
        onFocus={handleFocus}
        onKeyDown={handleKeydown}
        placeholder="Search"
        type="text"
        value={searchText}
        onChange={handleChange}
        // onBlur={() => setShowSug(false)}
      />
    </div>
  )
}

export default SearchInput
