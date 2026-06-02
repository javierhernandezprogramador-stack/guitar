import { useState, useEffect, useMemo } from "react";
import { db } from "../data/db";

export const useCart = () => {
    const initialcart = () => {
        const localStoragecart = localStorage.getItem("cart");

        return localStoragecart ? JSON.parse(localStoragecart) : [];
    };

    const [data, setData] = useState(db);
    const [cart, setcart] = useState(initialcart);

    const MAX_ITEMS = 5;
    const MIN_ITEMS = 1;

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    function addTocart(item) {
        const itemExists = cart.findIndex((guitar) => guitar.id === item.id);

        if (itemExists >= 0) {
            // Elemento existe en el carrito
            if (cart[itemExists].quantity >= MAX_ITEMS) return;
            const updatecart = [...cart];
            updatecart[itemExists].quantity++;
            setcart(updatecart);
        } else {
            item.quantity = 1;
            setcart((prevItem) => [...prevItem, item]);
        }
    }

    function removeFromcart(id) {
        setcart((prevItem) => prevItem.filter((guitar) => guitar.id !== id));
    }

    function increseQuantity(id) {
        const updatecart = cart.map((item) => {
            if (item.id === id && item.quantity < MAX_ITEMS) {
                return {
                    ...item,
                    quantity: item.quantity + 1,
                };
            }

            return item;
        });

        setcart(updatecart);
    }

    function decreseQuantity(id) {
        const updatecart = cart.map((item) => {
            if (item.id === id && item.quantity > MIN_ITEMS) {
                return {
                    ...item,
                    quantity: item.quantity - 1,
                };
            }

            return item;
        });

        setcart(updatecart);
    }

    function clearcart() {
        setcart([]);
    }

    // state derivado
    const isEmpty = useMemo(() => cart.length === 0, [cart]);
    const cartTotal = useMemo(
        () => cart.reduce((total, item) => total + item.quantity * item.price, 0),
        [cart],
    );

    return {
        data,
        cart,
        addTocart,
        removeFromcart,
        decreseQuantity,
        increseQuantity,
        clearcart,
        isEmpty,
        cartTotal
    }
}