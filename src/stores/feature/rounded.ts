import {createSlice, PayloadAction} from "@reduxjs/toolkit";
import {GetCookie, SetCookie} from "src/utils/function/set_cookie.ts";

interface rounded {
    button: string;
    card: string;
}

export interface RoundedState {
    rounded: rounded;
}

let btnRounded = GetCookie('round_btn')
let btnValue = ""
if (btnRounded === undefined) {
    SetCookie("round_btn", '5', 360)
    btnValue = '5'
} else {
    btnValue = btnRounded ?? '5';
}
let cardRounded = GetCookie('round_card')
let cardValue = ""
if (cardRounded === undefined) {
    SetCookie("round_card", '10', 360)
    cardValue = '10'
} else {
    cardValue = cardRounded ?? '10'
}
const initialState: RoundedState = {
    rounded:
        {
            button: btnValue,
            card: cardValue,
        },
};

export const roundedState = createSlice({
    name: "rounded",
    initialState,
    reducers: {
        fetch_rounded: (state, actions: PayloadAction<rounded>) => {
            state.rounded = actions.payload;
            SetCookie('round_btn', actions.payload.button.toString(), 360)
            SetCookie('round_card', actions.payload.card.toString(), 360)
        },
    },
});
export const {fetch_rounded} = roundedState.actions;
export default roundedState.reducer;
