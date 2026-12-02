export function Pagination({total=10}: {total:number}) {
  const limit = 6;
  const offset = 0;
  const rows = parseInt(`${total / limit}`) + (total % limit > 0 ? 1 : 0);
  const range = Array.from({ length: rows }, (el, index) => index + 1);

  return (
    <div className="mt-16 flex justify-center items-center gap-4">
      <button className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center hover:bg-secondary-container transition-colors">
        <span className="material-symbols-outlined">chevron_left</span>
      </button>
      {
        range.map((el, index) =>
          offset === index ?
            <span key={index} className="w-6 h-6 px-2 font-label-md text-primary font-bold">{index + 1}</span> :
            <button
              key={index}
              className="w-6 h-6 px-2 rounded-full font-label-md text-on-surface-variant hover:text-primary transition-colors hover:bg-primary-fixed-dim"
              onClick={() => {
                const filterUrl = new URL(window.location.href);
                filterUrl.searchParams.set('offset', `${index}`);
                // router.push(filterUrl.pathname + filterUrl.search);
              }}
            >
              {index + 1}
            </button>
        )
      }
      <button className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center hover:bg-secondary-container transition-colors">
        <span className="material-symbols-outlined">chevron_right</span>
      </button>
    </div>
  )
}
