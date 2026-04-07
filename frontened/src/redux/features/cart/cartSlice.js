import { createSlice } from "@reduxjs/toolkit";
import  Swal  from "sweetalert2";
const initialState = {
    cartItems: []
}

const cartSlice = createSlice({
    name: 'cart',
    initialState: initialState,
    reducers:{
        addToCart: (state, action) => {
            const existingItem = state.cartItems.find(item => item._id === action.payload._id);
            if(!existingItem) {
                state.cartItems.push(action.payload)
                Swal.fire({
                        position: "top-end",
                        icon: "success",
                        iconColor: "#209E98",
                        title: "Product Added To The Cart",
                        showConfirmButton: false,
                        timer: 1500
                    });
            }else(
                    Swal.fire({
                    title: "Already Added To cart",
                    text: "You won't be able to revert this!",
                    icon: "warning",
                    iconColor: "#209E98",
                    showCancelButton: true,
                    confirmButtonColor: "#209E98",
                    cancelButtonColor: "#B91C1C",
                    confirmButtonText: "OK!"
                    })
            )
        },
        removeFromCart : (state, action) => {
            state.cartItems = state.cartItems.filter(item => item._id !== action.payload._id)
        },
        clearCart: (state) => {
            state.cartItems = []
        }
    }
        });

export const  {addToCart, removeFromCart, clearCart} = cartSlice.actions;
export default cartSlice.reducer;