import axios from 'axios'
import Router from 'next/router'
// import { setNetworkError } from '@store/apps/networkError'
import { ROUTES } from '@utils/routes'
import { authService } from '@utils/auth-utils'

const http = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 30000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json'
  }
})

// ✅ Request interceptor
http.interceptors.request.use(
  config => {
    if (typeof window !== 'undefined') {
      const token = authService.getToken()?.jwt
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
    }
    
    return config
  },
  error => Promise.reject(error)
)

// ✅ Response interceptor
http.interceptors.response.use(
  response => response,
  error => {
    if (
      typeof window !== 'undefined' &&
      error.response &&
      (error.response.status === 401 || error.response.status === 403)
    ) {
      authService.removeToken()
      Router.push(ROUTES.HOME)
    }

    // Network error
    if (!error.response) {
      // setNetworkError(true)
    }

    return Promise.reject(error)
  }
)

export default http