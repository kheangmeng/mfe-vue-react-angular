'use client'

import { useState } from "react";
import { formatCurrency } from "../lib/utils";

export interface ItemProp {
  onAdd: () => void;
}

interface ItemModel {
  name: string;
  desc: string;
  price: number;
  info: string;
  tags: string[];
  img: string;
}

export function CardItem(item: ItemProp & ItemModel) {

  return (
    <div
      className="group flex flex-col bg-surface-container-low rounded-xl overflow-hidden hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 border border-outline-variant/30 dark:bg-gray-200"
      onClick={(e) => {
        // router.push(`/filters/${item.id}`);
      }}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          data-alt="A striking macro shot of coffee beans being roasted in a drum. The beans are just reaching a dark, glossy stage, reflecting the orange and red glow of the heating elements. The motion is suggested by a slight blur. The lighting is intense and warm, creating high contrast and emphasizing the raw power and heat of the roasting process. The aesthetic is tactile and industrial yet refined."
          src={item.img}
        />
        { item.tags && item.tags.length > 0 && (
          <div className=" absolute top-4 left-4 bg-secondary-container text-black bg-white dark:text-white dark:bg-black px-3 py-1 rounded-full font-label-md text-xs uppercase tracking-widest">
            {item.tags[0]}
          </div>
        )}
      </div>
      <div className="dark:text-black p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-headline-md text-headline-md text-brown-500">{item.name}</h3>
          <span className="font-headline-md text-primary">{formatCurrency(item.price)}</span>
        </div>
        <p className="font-label-md text-label-md text-on-secondary-container mb-4">Medium Roast</p>
        <p className="font-body-md text-on-surface-variant mb-6 line-clamp-2 italic">{item.desc}</p>
      </div>
    </div>
  );
}

export default function CardItemWrapper({ data}: { data: ItemModel[] }) {
  const [items, setItems] = useState<ItemModel[]>(data);

  const handleAddCartItem = async (item: ItemModel) => {
    // const req = { id: 0, item_id: item.id, user_id: userId || 0, quantity: 1 };
    // if(userId) {
    //   const cartId = await addCartItem(req, cookie);
    //   req.id = cartId;
    // }
    // const cart: CartItemModel = {
    //   ...req,
    //   order_quantity: item.quantity,
    //   name: item.name,
    //   desc: item.desc,
    //   price: item.price,
    //   img: item.img,
    // }
    // if(cartItemDispatch) {
    //   cartItemDispatch({ type: 'add', payload: cart })
    // }
  }

  return (
    <>
      {items.map((item: ItemModel, index: number) => (
        <CardItem
          key={`tag-${index}`} {...item}
          onAdd={() => handleAddCartItem(item)}
        />
      ))}
    </>
  )
}
