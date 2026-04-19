import axios from 'axios'
import router from '@/router'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 15000,
  withCredentials: false,
})

// 👉 REQUEST LOG
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')

  console.log("==== API REQUEST ====")
  console.log("URL:", config.url)
  console.log("METHOD:", config.method)
  console.log("DATA:", config.data)
  console.log("TOKEN:", token)

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

// 👉 RESPONSE LOG + KHÔNG auto logout
api.interceptors.response.use(
  (response) => {
    console.log("==== API RESPONSE ====")
    console.log("URL:", response.config.url)
    console.log("DATA:", response.data)
    return response
  },
  (error) => {
    console.error("==== API ERROR ====")
    console.error("URL:", error.config?.url)
    console.error("STATUS:", error.response?.status)
    console.error("DATA:", error.response?.data)

    // ❌ TẠM TẮT AUTO LOGOUT để debug
    // if (error.response?.status === 401) {
    //   localStorage.removeItem('token')
    //   localStorage.removeItem('user')
    //   router.replace({ name: 'Login' })
    // }

    return Promise.reject(error)
  }
)

export default api