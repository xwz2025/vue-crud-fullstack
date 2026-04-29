
import Vue from "vue";
import Vuex from "vuex"
import request from '@/utils/request'

Vue.use(Vuex)

export default new Vuex.Store({
    state:{
        username:'',
        token:''
    },
    mutations:{
        SET_USER(state,name){
            state.username=name
        },
        SET_TOKEN(state,token){
            state.token=token
        },
    },
    actions:{
        async login({ commit },userInfo){
            try {
                const res = await request.post('/login', {
                    username: userInfo.username,
                    password: userInfo.password
                })
                commit('SET_USER', res.username)
                commit('SET_TOKEN', res.token)
            } catch (err) {
                const msg = err.response?.data?.message || '网络错误'
                throw msg
            }
        }
    },
    getters:{
        getUsername:state => state.username,
        isLogin:state => !!state.token
    }
})