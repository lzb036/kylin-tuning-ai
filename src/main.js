import Vue from 'vue'
import App from './App.vue'
import router from './router'
import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';
import 'lib-flexible/flexible.js'
//引入vuex
import store from './store'

import VueParticles from 'vue-particles';

//引入boxicons的css文件
import 'boxicons/css/boxicons.min.css';


Vue.config.productionTip = false
Vue.use(ElementUI);
Vue.use(VueParticles)


// 导航守卫
router.beforeEach((to, from, next) => {
  const token = store.state.token;

  if (token&&token!=='') {
      if (to.path === '/login') {
          next({ path: '/home' }); // 如果 token 存在并且尝试访问登录页，则重定向到首页
      } else {
          next(); // 允许访问其他页面
      }
  } else {
      if (to.path !== '/login') {
          next({ path: '/login' }); // 如果 token 不存在并且尝试访问非登录页，则重定向到登录页
      } else {
          next(); // 允许访问登录页
      }
  }
});

//监听token的变化，并且同步到vuex中
window.addEventListener('storage', (event) => {
    if (event.key === 'token') {
        if((event.newValue === ''||!event.newValue)&&router.currentRoute.path !== '/login'){
            window.location.reload()
        }
        store.commit('setToken', event.newValue || '');
    }
});

new Vue({
  router,
  //将vuex设置在全局
  store,
  render: h => h(App)
}).$mount('#app')
