import Vue from 'vue'
import VueRouter from 'vue-router'
Vue.use(VueRouter)

const routes = [
  {
    path: '/',
      redirect: '/home',//重定向，作用是使得刚进入/时就重定向为/home
    name: 'main',
    component: () => import('@/views/MainView.vue'),
    children: [
          {
            path: '/home',
            name: 'home',
            component: () => import('@/components/draws/HomeDraw.vue'),
            meta: { hideFloatingWindow:false }
          },
          {
            path:'/monitor',
            name:'monitor',
            component:()=>import('@/components/draws/MonitorDraw.vue'),
            meta: { hideFloatingWindow:false }
          },
          {
            path: '/setting',
            name: 'setting',
            component: () => import('@/components/draws/SettingDraw.vue'),
            meta: { hideFloatingWindow:false }
          },
          {
            path:'/test',
            name: 'test',
            component: () => import('@/components/draws/TestDraw.vue'),
            meta: { hideFloatingWindow:false }
          },
          {
            path:'/adjust',
            name: 'adjust',
            component: () => import('@/components/draws/AdjustDraw.vue'),
            meta: { hideFloatingWindow:false }
          },
          {
            path:'/log',
            name:'log',
            component:()=>import('@/components/draws/LogDraw.vue'),
            meta: { hideFloatingWindow:false }
          },
          {
            path:'/result',
            name:'result',
            component:()=>import('@/components/draws/AdjustResult.vue'),
            meta: { hideFloatingWindow:false }
          },
          {
            path:'/ai',
            name:'ai',
            component:()=>import('@/components/draws/AiDraw.vue'),
            meta: { hideFloatingWindow:true }
          },
          {
            path:'/inner',
            name:'inner',
            component:()=>import('@/components/draws/InnerAdjustDraw.vue'),
            meta: { hideFloatingWindow:false }
          },
          {
            path:'/cluster',
            name:'cluster',
            component:()=>import('@/components/draws/ClusterAdjustDraw.vue'),
            meta: { hideFloatingWindow:false }
          },
          {
            path:'/nginx',
            name:'nginx',
            component:()=>import('@/components/draws/NginxAdjustDraw.vue'),
            meta: { hideFloatingWindow:false }
          }
    ]
  },
    {
        path: '/login',
        name: 'login',
        component: () => import('@/views/LoginView.vue')
    }

]

const router = new VueRouter({
  routes
})

export default router
