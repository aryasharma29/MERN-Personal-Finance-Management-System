import api from "./api";

const API = "/investments";

export const getInvestments = async () => {
    const res = await api.get(API);
    return res.data;
};

export const addInvestment = async (data) => {
    const res = await api.post(API, data);
    return res.data;
};

export const updateInvestment = async (id, data) => {
    const res = await api.put(`${API}/${id}`, data);
    return res.data;
};

export const deleteInvestment = async (id) => {
    const res = await api.delete(`${API}/${id}`);
    return res.data;
};