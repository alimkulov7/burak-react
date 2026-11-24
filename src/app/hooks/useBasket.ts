import { useState } from "react";
import { CartItem } from "../../lib/types/search";


const useBasket = () => {
  const cartJson: string | null = localStorage.getItem("cartData");
  const currentCart = cartJson ? JSON.parse(cartJson) : [];
  const [carItems, setCartItems] = useState<CartItem[]>(currentCart);

  const onAdd = (input: CartItem) =>{
    const exist : any = carItems.find((item: CartItem) => item._id === input._id);
    if(exist) {
      const cartUpdate = carItems.map((item: CartItem) => 
      item._id === input._id
       ? {...exist, quantity: exist.quantity + 1 }
       : item
      );
      setCartItems(cartUpdate);
      localStorage.setItem("cartData", JSON.stringify(cartUpdate));

    }else{
      const cartUpdate = [...carItems, {...input}];
      setCartItems(cartUpdate);
      localStorage.setItem("cartData", JSON.stringify(cartUpdate));
    }
  };

  const onRemove = (input: CartItem) => {
    const exist: any = carItems.find(
        (item: CartItem) => item._id === input._id
    );
    if(exist.quantity === 1) {
        const cartUpdate = carItems.filter((item: CartItem) => item._id !== input._id);
         setCartItems(cartUpdate);
        localStorage.setItem("cartData", JSON.stringify(cartUpdate));
    }else{
        const cartUpdate = carItems.map((item: CartItem) =>
             item._id === input._id
                 ? {...exist, quantity:exist.quantity -1 }
                 : item
                );
        setCartItems(cartUpdate);
        localStorage.setItem("cartData", JSON.stringify(cartUpdate));
                
    }
  };

  const onDelete = (input: CartItem) => {
    const cartUpdate = carItems.filter(
        (item: CartItem) => item._id !== input._id
    );
        setCartItems(cartUpdate);
        localStorage.setItem("cartData", JSON.stringify(cartUpdate));
  };

  const onDeleteAll = () => {
    setCartItems([]);
    localStorage.removeItem("cartData");
  };

  return {
    carItems,
    onAdd,
    onRemove,
    onDelete,
    onDeleteAll,
  }
}

export default useBasket;