
import Vue from 'vue';
import Vuex from 'vuex';

Vue.use(Vuex);

export default new Vuex.Store({
    state: {
        // 存储登录的token，判断是否已经登录
        token: JSON.parse(localStorage.getItem('token')) || '',
        //全局存储配置文件信息
        configInfo:{},
        running:false,

    },
    mutations: {
        setRunning(state,running){
            state.running=running
        },
        setToken(state, token) {
            state.token = {...token};
            localStorage.setItem('token', JSON.stringify(token));
        },
        clearToken(state) {
            state.token = '';
            localStorage.removeItem('token');
        },
        setConfigInfo(state,configInfo){
            state.configInfo=configInfo
        }
    },
    //用来在组件中使用，触发mutations里的那些方法
    actions: {
        setR({commit},running){
            commit('setRunning',running)
        },
        save({commit},configInfo){
            commit('setConfigInfo',configInfo)
        },
        //{commit} 解构赋值，把commit提交对象解构出来
        login({ commit }, token) {
            //调用mutations中的方法，并且传递参数
            commit('setToken', token);
        },
        logout({ commit }) {
            commit('clearToken');
        },
    },
});
