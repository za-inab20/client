import { createSlice } from "@reduxjs/toolkit";

const getUsersFromStorage = () => {
  const users = localStorage.getItem("users");
  return users ? JSON.parse(users) : [];
};

const initialState = {
  users: getUsersFromStorage(),
  currentUser: null,
  isError: false,
  message: "",
};

const userSlice = createSlice({
  name: "users",
  initialState,

  reducers: {
    // REGISTER
    addUser: (state, action) => {
      const existingUser = state.users.find(
        (user) => user.email === action.payload.email
      );

      if (existingUser) {
        state.isError = true;
        state.message = "Email already exists";
      } else {
        state.users.push(action.payload);
        localStorage.setItem("users", JSON.stringify(state.users));

        state.isError = false;
        state.message = "Registration successful";
      }
    },

    // LOGIN
    getUser: (state, action) => {
      const foundUser = state.users.find(
        (user) =>
          user.email === action.payload.email &&
          user.password === action.payload.password
      );

      if (foundUser) {
        state.currentUser = foundUser;
        state.isError = false;
        state.message = "Login successful";
      } else {
        state.isError = true;
        state.message = "Invalid email or password";
      }
    },

    // LOGOUT
    logoutUser: (state) => {
      state.currentUser = null;
      state.message = "Logged out";
    },
  },
});

export const { addUser, getUser, logoutUser } = userSlice.actions;
export default userSlice.reducer;