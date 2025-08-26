import axios  from "axios";


const axiosInstance = axios.create({
    baseURL: ""
})

axiosInstance.interceptors.request.use(
  
    (config)=>{
        const token = localStorage.getItem('congent-token');

        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`; // Attach token
          }
           return config;

    },(error) =>{
        return Promise.reject(error)
    });

 export default axiosInstance;