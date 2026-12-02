export function SortItem() {

  return (
    <div className="dark:text-black flex items-center gap-2 font-label-md text-on-surface-variant">
      <span>Sort by:</span>
      <select
        className="bg-transparent border-none focus:ring-0 font-bold text-primary cursor-pointer p-0"
        onChange={(e) => {
          const value = e.target.value;
          const filterUrl = new URL(window.location.href);
          filterUrl.searchParams.set('sort', value);
          // router.push(filterUrl.pathname + filterUrl.search);
        }}
      >
        <option value="-createdAt">Newest</option>
        <option value="price">Price: Low to High</option>
        <option value="-price">Price: High to Low</option>
      </select>
    </div>
  )
}
