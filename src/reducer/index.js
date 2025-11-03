// import {combineReducers} from "@reduxjs/toolkit"; 
// import authReducer from "../slices/authslice"
// // import createReducer from "redux-toolkit/lib/createReducer";
// import cartReducer from "../slices/cartSlice"
// import profileReducer from "../slices/profileslice"


// const rootReducer = combineReducers({
//     auth : authReducer,
//     profile : profileReducer,
//     cart: cartReducer,

// })

// export default rootReducer; 




import { combineReducers } from "@reduxjs/toolkit";

import authReducer from "../slices/authSlice"
import profileReducer from "../slices/profileSlice"
import cartReducer from "../slices/cartSlice"
import courseReducer from "../slices/courseSlice"
import viewCourseReducer from "../slices/viewCourseSlice"

const rootReducer = combineReducers({
    auth:authReducer,
    cart:cartReducer,
    profile:profileReducer,
     course:courseReducer,
    viewCourse:viewCourseReducer, 
})

export default rootReducer
