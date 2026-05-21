import { useState } from "react";

import PLANTS from "./data";

import Cart from "./cart/Cart";
import Plants from "./plants/Plants";

export default function App() {
  const [cart, setCart] = useState([]);
  const addToCart = (plant) => {
    // First check if the plant is in the cart
    // and it is in the cart if we can fimd an item with the same id
    const itemExists = cart.find((i) => i.id === plant.id);
    // If plant already in the cart, update the quanitity by 1
    if (itemExists) {
      setCart(
        // Need to use map to change array in state
        cart.map((item) =>
          // If the item is the one we want to change
          item.id === plant.id
            ? // Then we copy item, and increace the quantity of 1
              { ...item, quantity: item.quantity + 1 }
            : // Otherwise, we do not do anything to the item
              item,
        ),
      );
    } else {
      // If the plant is not already in the cart,
      //then we append a new item with a quantity of 1.
      const item = { ...plant, quantity: 1 };
      setCart([...cart, item]);
    }
  };
  const removeFromCart = (itemToRemove) => {
    setCart(
      // Use map to update the quantity, then filter to keep only positive quantity.
      cart
        .map((item) =>
          item.id === itemToRemove.id
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  return (
    <>
      <h1>Proper Plants</h1>
      <main>
        <Plants plants={PLANTS} addToCart={addToCart} />
        <Cart
          cart={cart}
          removeFromCart={removeFromCart}
          addToCart={addToCart}
        />
      </main>
    </>
  );
}
