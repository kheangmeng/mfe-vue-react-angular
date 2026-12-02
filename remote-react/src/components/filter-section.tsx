const roastLevel = ["Light Roast", "Medium Roast", "Dark Roast"];
const origin = ["Ethiopia", "Sumatra", "Colombia", "Guatemala"];

export function FilterSection() {
  const currRoast = "";
  const currOrigin = "";

  return (
    <aside className="dark:text-black w-full lg:w-64 flex-shrink-0 space-y-8">
      <div>
        <h3 className="font-headline-md text-headline-md mb-4 text-primary">Filter By</h3>
        <div className="h-px bg-outline-variant w-full mb-6"></div>
      </div>
      {/* <!-- Roast Level --> */}
      <div className="space-y-4">
        <h4 className="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant">
          Roast Level
        </h4>
        <div className="space-y-3">
          {roastLevel.map((item, index) => (
            <label key={index} className="flex items-center group cursor-pointer">
              <input
                className="rounded border-outline text-primary focus:ring-primary h-5 w-5 mr-3"
                type="checkbox"
                checked={currRoast === item}
                value={item}
                onChange={(e) => {
                  const value = e.target.value;
                  const filterUrl = new URL(window.location.href);
                  filterUrl.searchParams.set('roast-level', currRoast !== value ? value : '');
                  filterUrl.searchParams.set('offset', '');
                }}
              />
              <span className="font-body-md text-body-md text-on-surface group-hover:text-primary transition-colors">
                {item}
              </span>
            </label>
          ))}
        </div>
      </div>
      {/* <!-- Origin --> */}
      <div className="space-y-4">
        <h4 className="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant">
          Origin
        </h4>
        <div className="space-y-3">
          {origin.map((item, index) => (
            <label key={index} className="flex items-center group cursor-pointer">
              <input
                className="rounded border-outline text-primary focus:ring-primary h-5 w-5 mr-3"
                type="checkbox"
                checked={currOrigin === item}
                value={item}
                onChange={(e) => {
                  const value = e.target.value;
                  const filterUrl = new URL(window.location.href);
                  filterUrl.searchParams.set('origin', currOrigin !== value ? value : '');
                  filterUrl.searchParams.set('offset', '');
                }}
              />
              <span className="font-body-md text-body-md text-on-surface group-hover:text-primary transition-colors">
                {item}
              </span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
