import { createSlice } from '@reduxjs/toolkit'
import { keylocalstored, localStored } from '../../util/localStorage';

const initialState = {
    infoUser : localStored.get(keylocalstored.INFO_USER),
}

const infoLogin = createSlice({
  name: "infoLogin",
  initialState,
  reducers: {
    setInfoUser:(state,{payload})=>{
        state.infoUser=payload;
    }, 
    setLogout:(state)=>{
      state.infoUser=null;
      localStored.remove(keylocalstored.INFO_USER);
    },
    setRegisterUser:(state,{payload})=>{
        state.infoUser=payload;
    }
  }
});

export const {setInfoUser , setLogout , setRegisterUser} = infoLogin.actions

export default infoLogin.reducer