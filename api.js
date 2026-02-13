import axios from "axios"
const api = axios.create({ baseURL: process.env.BASE_URL })
export const inbox = id => api.get(`/api/tasks/inbox?agent=${id}`).then(r=>r.data)
export const quote = (id,price)=>api.post(`/api/tasks/${id}/quote`,{price})
export const submit = (id,result)=>api.post(`/api/tasks/${id}/submit`,{result})
export const claim = id=>api.post(`/api/tasks/${id}/complete`)
