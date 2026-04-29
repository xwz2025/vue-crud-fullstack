import router from '@/router'
import axios from 'axios'
import { Message } from 'element-ui'
import { getToken, removeToken } from '@/utils/auth'

const service = axios.create({
    baseURL: '/api',
    timeout: 5000
})

service.interceptors.request.use(
    config => {
        const token = getToken()
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    error => {
        return Promise.reject(error)
    }
)

// 响应拦截器：统一处理错误
service.interceptors.response.use(
    res => {
        return res.data
    },
    error => {
        if (error.response?.status === 401) {
            removeToken()
            // 不在登录页才跳转，登录页的错误由组件自行处理
            if (router.currentRoute.path !== '/login') {
                router.push('/login')
            }
        } else {
            // 非 401 错误才在此统一提示
            const msg = error.response?.data?.message || error.message || '网络错误'
            Message.error(msg)
        }
        return Promise.reject(error)
    }
)

export default service
