import axios from "axios";

const presidentsApi = import.meta.env.VITE_PRESIDENTS_API_URL
const presidentsEndPoint = import.meta.env.VITE_PRESIDENTS_ENDPOINT_PATH

const http = axios.create({
    baseURL: presidentsApi,
})

export class PresidentsApi {
    getPresidents(){
        return http.get(`${presidentsEndPoint}`);
    }
}