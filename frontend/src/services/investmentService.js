import axios from "axios";


const API = "http://localhost:5000/api/investments";


const config = () => {

    return {

        headers:{
            Authorization:
            `Bearer ${localStorage.getItem("token")}`
        }

    };

};



export const getInvestments = async()=>{

    const res = await axios.get(
        API,
        config()
    );

    return res.data;

};



export const addInvestment = async(data)=>{

    const res = await axios.post(
        API,
        data,
        config()
    );

    return res.data;

};



export const updateInvestment = async(id,data)=>{

    const res = await axios.put(
        `${API}/${id}`,
        data,
        config()
    );

    return res.data;

};



export const deleteInvestment = async(id)=>{

    const res = await axios.delete(
        `${API}/${id}`,
        config()
    );

    return res.data;

};