import axios from "axios";
//here we only have the axios & we have created the instance of axios called api (& provided the baseUrl & this is the VITE_BASE_URL)
const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL || "",
    withCredentials: true,
});

//we have created the instance of axios called api (& provided the baseUrl & this is the VITE_BASE_URL),so we have to update
//the baseUrl in our environment variable(in env file)

//& in env file we will add our backend server url i.e. running on port:3000 =>  [ VITE_BASE_URL: http://localhost:3000 ]


export default api;

//integrated the backend APIs with our frontend
