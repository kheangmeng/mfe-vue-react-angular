import CardItemWrapper from "./card-item";
import { FilterSection } from "./filter-section";
import { SortItem } from "./sort-item";
import { Pagination } from "./pagination";

interface ItemQuery {
  name: string;
  limit: string;
  offset: string;
  sort: string;
  price: string;
  origin: string;
  'roast-level': string;
  'price-min': string;
  'price-max': string;
  'quantity-min': string;
  'quantity-max': string;
}

const items = [
  {
    name: "Ethiopian Yirgacheffe",
    desc: "Notes of Citrus, Jasmine, and Bergamot. A floral, elegant cup with bright acidity.",
    price: 24,
    info: "Light Roast",
    tags: ["Single Origin"],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDEtb3YarQ0ujgtf0PlPYXEt_BPRjyYSUXjW7-PxXaUwmRV6P-9JNNNQYFhq9ySk4y_ciNDi_TJ5XuZyqOP632UT4Yr4zw4GO9bfGcFILEcV6wVAxS4_co3m0iRt8dAV8v4kZ_9kWTXegDKYDcRX7Uizw9TUAUbm4eKKc8zgG7CMxcqvlNAzFVYAyTpMytdH0DaMH-vDDZ-sUPNAKQ51aT6ZLVY82XVhLmaj0X55DkRkJVdclpYluT2cBOi_gWrLZK3jBoOEmtbNFUn",
  },
  {
    name: "Sumatran Mandheling",
    desc: "Dark Chocolate &amp; Hazelnut",
    price: 22.5,
    info: "Dark Roast",
    tags: ["Heirloom"],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCqmnLnHdWwkWl8pIkFXluej0BA9Fp7clkxyimK4NZQ1lenO-Vnkib0RtD70RsQSP3BfNchOgAseiJxT0ZvhjuVgFF08MD6e1q9cfJFxPAlXZcc0hpu4tN91qp4cKrnsZjNddJF8TorTlYeJPSyFx1Co6flO_Ncwy_TKxnLcGz66TPGggTrLHIflVNsX5iakgRSUM3nMyLJ9oALVmRxcgZ5H1XAog1bGegD0dE5yRHT7KDTzYHAag0wSCBWcIZyXfeWNKyt0N3S_poY",
  },
  {
    name: "Guatemala Antigua",
    desc: "Notes of Cocoa, Spice, and Caramel. Well-balanced with a smooth finish.",
    price: 26.3,
    info: "Medium Roast",
    tags: ["Exclusive"],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXp2Jymk_2WfoK9mRWr9cFA0xr1mTdDLHEWanaZX8VRoniz6n2wmarwS4OemOjMyKricl4pE-M4bQAh4GkMdq691r67m79vSlcGAb7tvR1M01rCtb5jc6NUttvHaa95BfflSBl8uT3LvGoc7XSZ3Aewhik1Ao7e4z3l6VRpxiUOGYmNRZVXxFzYmFe1WWeBt-ddyUszEFLMxHR9bZDvE4SAzN0JaUUXqdk45hCrbA5jfcT1P4LRnVEIBVZQvrvpMVlvcKjgm6pxGkQ",
  },
  {
    name: "Honduran Pacamara",
    desc: "Nectarine, Almond, and Honey. A complex, sweet, and fruit-forward experience.",
    price: 28,
    info: "Medium-Light Roast",
    tags: [],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCluMhRJ0R7FrPknSM5vGREGDPh095VEoTGnHFnaU1xwUusTxDI07k2KCunCARjlcS2ysqxvAxNfj7vaAt95KANP9vAZybIiVWL--gOVjbQbAajcOxy_qaT6f9t24tnLBS6l_C27jjO51P1LrNKA1A3HKeefb3SmhOAhOFDhPpQFsgVdL8UkTrUUj2AQxydHPQ1rShYH9OUIKiOYIxJ24Ag9kpT6u8yqLmOFA3V9rsEt-K_EzOeWEi2ttKao019BhF-KZUxIe2I2xI4",
  },
  {
    name: "Colombian Huila",
    desc: "Stone Fruit, Milk Chocolate, and Walnut. Classic, dependable, and deeply comforting.",
    price: 20.8,
    info: "Medium Roast",
    tags: ["Seasonal"],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsBX9bnEBe3WWErWJjMTxsMHRrvg9MiYlNf3x8FvxZijRxHCJngQRwA8PTCPkKCFUPQcScnl-FrTe62fRNuJRbK4yH6emyeV4zYoGQ8pR9mmWDxufZlE_Aq9sT0u8SFGsFbiPiVj13c6aoC-5geq1uGXbRkyBrR7nyUO569YNGiqlCY2a9A3i7YTea1mkmBUMVMb-zB-FOxz5CIyzC6ow04OIOATilRBgQqpBkgb6ehBsHvyvRFAqWMPeen5Qg7CtTU7BAgoslemaw",
  },
  {
    name: "Kenyan SL28",
    desc: "Blackcurrant, Tomato Jam, and Grapefruit. Vibrant acidity and intense sweetness.",
    price: 32.7,
    info: "Medium Roast",
    tags: [],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8OM_QMlOSPyC6BRSKtyH8JHcjVkJ7LYFYDKJkhrYXBTj-NA9fBgAVWuPuU3iYvkk7Q4vulvGcH-7wG6BcMRcQhGeQIIRKoQ0vIfz0wHEgYI0Cu2rM9anACzblt7U69rifsWanBqz516hVVSY_OnfIPgnFtZlDtwG7vjkoEO9Y2qIk_D_DuwCAumWxAann0HDYlnycIMcyEfoHK-2dJYRfEXtgxk7QF-v3B00V7ki6n1tM4XgQIKP4981Jv7DNXUOQm5Zv5ZPgq4RM",
  },
];

export function ProductList({ searchParams }: { searchParams: ItemQuery }) {
  return (
    <>
      <div className="pt-24"></div>
      <section className="relative h-[409px] min-h-[400px] flex items-center justify-center overflow-hidden mb-16 mx-margin-mobile md:mx-margin-desktop rounded-xl">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover"
            data-alt="A cinematic close-up of dark roasted coffee beans being poured into a wooden bowl. The lighting is warm and golden, reminiscent of early morning sunlight streaming through a window. The focus is sharp on the texture of the beans, emphasizing their oily sheen and rich brown color. The overall atmosphere is peaceful, premium, and deeply rooted in the ritual of coffee making."
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzlAkx3WZa4pYOQMEMRIjcuzMY0_VQBXK3T2Q4sAYV5XJtwHakUck8OoeDjygNL3Gt6V_lkmsN56S-NMFX_hq2AKjnJODR3ONQi674_iNS8bWhZLQyIufTC5NsUja8jLApbK6Z1emdoN3Hkd4ddNAMg3OpPjsy_wbjQNB_8cYgJjnVvJ6cyIuBbaKyal6ipSgbHSIKXvpcB8UyWFd-kFt_MRfweQ4_JTxxCXA0-FWY7RzTUbZ8bt7m6rOFXU8EzTzElNIiLaAYPXq-"
          />
          {/* <div className="absolute inset-0 hero-gradient"></div> */}
          <div className="absolute inset-0 hero-overlay dark:hero-overlay"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl mb-4">
            The Seasonal Collection
          </h1>
          <p className="font-body-lg text-body-lg max-w-2xl mx-auto opacity-90">
            Curated micro-lots and specialty roasts sourced with integrity, roasted with patience.
          </p>
        </div>
      </section>
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-24">
        <div className="flex flex-col lg:flex-row gap-12">
          <FilterSection />

          <div className="flex-grow">
            <div className="dark:text-black flex justify-between items-center mb-8">
              <span className="font-body-md text-on-surface-variant">Showing {items.length} results</span>
              <SortItem />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 xl:grid-cols-3 gap-gutter">
              <CardItemWrapper data={items} />
            </div>
            {
              items?.length < 1 ?
                <div className="flex justify-center font-bold mt-20">No Item Available!</div>
                :
                <Pagination total={items.length} />
            }
          </div>
        </div>
      </div>
    </>
  );
}
