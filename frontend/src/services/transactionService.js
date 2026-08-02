import API from "./api";


// GET ALL TRANSACTIONS

export const getTransactions = async()=>{

    const response = await API.get(
        "/transactions"
    );

    return response.data;

};




// ADD TRANSACTION

export const addTransaction = async(data)=>{

    const response = await API.post(

        "/transactions",

        data

    );

    return response.data;

};




// UPDATE TRANSACTION

export const updateTransaction = async(id,data)=>{

    const response = await API.put(

        `/transactions/${id}`,

        data

    );

    return response.data;

};




// DELETE TRANSACTION

export const deleteTransaction = async(id)=>{

    const response = await API.delete(

        `/transactions/${id}`

    );

    return response.data;

};