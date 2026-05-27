
const SearchBar = ({
searchTerm,
  setSearchTerm,
}) => {

  return (
    <div className='mb-6'>
       <input type="text" placeholder='Search Developers or posts..'
       value={searchTerm}
       onChange={(e) =>
          setSearchTerm(e.target.value)
        }
        className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-700 dark:bg-gray-800 outline-none"
/>
    </div>
  );
};

export default SearchBar
