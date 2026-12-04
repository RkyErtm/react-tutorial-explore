import { createSlice } from "@reduxjs/toolkit";

const getFromLocalStorage = () => {
    const basket = localStorage.getItem("basket");
    if (basket) {
        return JSON.parse(basket);
    }
    return [];
};

const initialState = {
    products: getFromLocalStorage()
}
const writeToLocalStorage = (basket) => {
    localStorage.setItem("basket", JSON.stringify(basket));
}

export const basketSlice = createSlice({
    name: "basket",
    initialState,
    reducers: {
        addToBasket: (state, action) => {
            const existingProduct = state.products.find(product => product.id === action.payload.id);
            if (existingProduct) {
                existingProduct.count += action.payload.count;
            } else {
                state.products.push(action.payload);
            }
            writeToLocalStorage(state.products);
        },
        removeFromBasket: (state, action) => {
            state.products = state.products.filter(product => product.id !== action.payload);
            writeToLocalStorage(state.products);
        },
        increaseCount: (state, action) => {
            const product = state.products.find(product => product.id === action.payload);
            if (product) {
                product.count += 1;
            }
            writeToLocalStorage(state.products);
        },
        decreaseCount: (state, action) => {
            const product = state.products.find(product => product.id === action.payload);
            if (product && product.count > 1) {
                product.count -= 1;
            }
            writeToLocalStorage(state.products);
        }
    }
});

export const { addToBasket, removeFromBasket, increaseCount, decreaseCount } = basketSlice.actions;
export default basketSlice.reducer;