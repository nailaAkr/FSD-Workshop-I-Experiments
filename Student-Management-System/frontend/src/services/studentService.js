import axios from 'axios';

const API = import.meta.env.VITE_API_BASE_URL;

export const getStudents = async () => {
    const response = await axios.get(`${API}/students`);
    return response.data;
};

export const addStudent = async (student) => {
    const response = await axios.post(`${API}/students`, student);
    return response.data;
};

export const deleteStudent = async (id) => {
    const response = await axios.delete(`${API}/students/${id}`);
    return response.data;
};
export const updateStudent = async (id, student) => {
    const response = await axios.put(`${API}/students/${id}`, student);
    return response.data;
};