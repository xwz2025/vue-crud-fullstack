import Vue from 'vue'
import VueRouter from 'vue-router'
import HomePage from '@/views/HomePage.vue'
import ListPage from '@/views/ListPage.vue'
import LoginPage from '@/views/LoginPage.vue'
import ProfilePage from '@/views/ProfilePage.vue'
import Layout from '@/layout/Layout.vue'
import { getToken, isTokenValid, removeToken } from '@/utils/auth'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    component: Layout,
    redirect: '/home',
    meta: { title: '首页' },
    children: [
      { path: 'home', component: HomePage, meta: { title: '首页' } },
      { path: 'list', component: ListPage, meta: { title: '列表管理' } },
      { path: 'profile', component: ProfilePage, meta: { title: '个人信息' } }
    ]
  },
  {
    path: '/login',
    component: LoginPage,
    meta: { title: '登录' }
  },
  {
    path: '*',
    redirect: '/'
  }
]

const router = new VueRouter({
  mode: 'history',
  routes
})

// 白名单：无需登录即可访问
const whiteList = ['/login']

router.beforeEach((to, from, next) => {
  const title = to.meta?.title
  if (title) {
    document.title = title + ' - Vue CRUD 后台'
  }

  const hasToken = getToken()
  const tokenValid = isTokenValid()

  if (hasToken && tokenValid) {
    // 已登录用户访问登录页 → 重定向到首页
    if (to.path === '/login') {
      return next('/')
    }
    return next()
  }

  if (whiteList.includes(to.path)) {
    // 白名单路径直接放行（包括已登录和未登录）
    return next()
  }

  if (hasToken && !tokenValid) {
    // token 存在但已过期，清除后重定向到登录页
    removeToken()
    // 携带原始目标路径
    return next('/login?redirect=' + encodeURIComponent(to.fullPath))
  }

  // 无 token：跳转登录页并带上目标路径
  if (to.path !== '/login') {
    const redirect = to.path === '/' ? '' : '?redirect=' + encodeURIComponent(to.fullPath)
    return next('/login' + redirect)
  }

  next()
})

// 全局后置钩子：滚动到顶部
router.afterEach(() => {
  window.scrollTo(0, 0)
})

export default router
