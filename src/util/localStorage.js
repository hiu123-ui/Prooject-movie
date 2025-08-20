export const keylocalstored={
    INFO_USER:"INFO_USER",
}

export const localStored = {
    set:(key,value)=>{
        let valueString=JSON.stringify(value);
        localStorage.setItem(key,valueString);
    },

    get:(key)=>{
        let valueString=localStorage.getItem(key);

        return JSON.parse(valueString);
    },

    remove:(key)=>{
        localStorage.removeItem(key);
    }
}