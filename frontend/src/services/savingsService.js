import api from "./api";


export const getSavings = async()=>{

    const response = await api.get("/savings");

    return response.data;

};



export const addSaving = async(data)=>{

    const response = await api.post(
        "/savings",
        data
    );

    return response.data;

};



export const updateSaving = async(id,data)=>{

    const response = await api.put(
        `/savings/${id}`,
        data
    );

    return response.data;

};



export const deleteSaving = async(id)=>{

    const response = await api.delete(
        `/savings/${id}`
    );

    return response.data;

};