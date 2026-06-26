/* eslint-disable no-unused-vars */
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { config, lien_settings } from "static/Lien";

const initialState = {
  badge: [],
  readbadge: "",
  readbadgeError: "",
};
export const Readbadge = createAsyncThunk("badge/Readbadge", async () => {
  try {
    const response = await axios.get(lien_settings + "/badgeSidebar", config);
    return response.data;
  } catch (error) {
    if (error) {
      console.log("Error");
    }
  }
});

const badge = createSlice({
  name: "badge",
  initialState,
  reducers: {},
  extraReducers: {
    [Readbadge.pending]: (state, action) => {
      return {
        ...state,
        readbadge: "pending",
        readbadgeError: "",
      };
    },
    [Readbadge.fulfilled]: (state, action) => {
      return {
        badge: action.payload,
        readbadge: "success",
        readbadgeError: "",
      };
    },
    [Readbadge.rejected]: (state, action) => {
      return {
        ...state,
        readbadge: "rejected",
        readbadgeError: action.payload,
      };
    },
  },
});

export default badge.reducer;
