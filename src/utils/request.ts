import axios from 'axios';
import { ElMessage } from 'element-plus';

const service = axios.create({
    baseURL: '/api',
    timeout: 5000,
});

// 请求拦截器
service.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token') || '';
        config.headers['token'] = token;
        // delete config.headers.outerData;
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// 响应拦截器
service.interceptors.response.use(
    (response) => {
        const { data, config } = response;
        if (data.code === '200') {
            return config.headers.outerData ? data : data.data;
        } else {
            if (data.code === '-1' &&  ['/user/login', '/user/add'].includes(config.url || '')) {
                if (!config.url?.includes('/login')) {
                    ElMessage.error(data.msg || '登录过期，请重新登录');
                    localStorage.removeItem('token');
                    localStorage.removeItem('userInfo');
                    // window.location.href = '/auth/login';
                }
            } else {
                ElMessage.error(data.msg || '登录过期，请重新登录');
                return Promise.reject('网络请求失败');
            }
        }
        return response;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default service;