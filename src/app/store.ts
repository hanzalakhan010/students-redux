import { configureStore } from '@reduxjs/toolkit';
import studentSlice from '../fetaures/students';


export const store = configureStore({
    reducer: {
        // Add your reducers here
        // counter: counterReducer,
        students: studentSlice
    },
});


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;