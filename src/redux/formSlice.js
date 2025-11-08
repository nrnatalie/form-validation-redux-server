import { createSlice } from "@reduxjs/toolkit"; 


const initialState = {
	data: null,
	isLoading: false,
	error: null,
};

const formSlice = createSlice({
	name: "form",
	initialState,
	reducers: {
		submitFormStart: (state) => {
			state.isLoading = true;
			state.error = null;
		},
		submitFormSuccess: (state, action) => {
			state.isLoading = false;
			state.data = action.payload;

		},
		submitFormFailure: (state, action) => {
			state.isLoading = false;
			state.error = action.payload;
		}
	}
})

export const { submitFormStart, submitFormSuccess, submitFormFailure } =
formSlice.actions;
export default formSlice.reducer;  