import Vue from 'vue'
import VueRouter from 'vue-router'
import VuePouchDB from 'vue-pouch-db';

import routes from './routes'

import VueApexCharts from 'vue-apexcharts'
Vue.use(VueApexCharts)

Vue.component('apexchart', VueApexCharts)
Vue.use(require('vue-faker'));

Vue.use(VuePouchDB);
Vue.use(VueRouter)

/*
 * If not building with SSR mode, you can
 * directly export the Router instantiation
 */

export default function ( { store, ssrContext }) {
  const Router = new VueRouter({
    scrollBehavior: () => ({ x: 0, y: 0 }),
    routes,

    // Leave these as is and change from quasar.conf.js instead!
    // quasar.conf.js -> build -> vueRouterMode
    // quasar.conf.js -> build -> publicPath
    mode: process.env.VUE_ROUTER_MODE,
    base: process.env.VUE_ROUTER_BASE
  })

  //proteger vistas para no acceder si no está logueado
  Router.beforeEach((to, from, next) => {
    const requiresAuth = to.matched.some(record =>
      record.meta.requiresAuth)
      const isLogged = store.state.auth.isLogged


    if(!requiresAuth && isLogged && to.path === '/login') {
      return next('/tabs-semilla')
    }
    if(!requiresAuth && isLogged && to.path === '/register') {
      return next('/tabs-semilla')
    }
    if(!requiresAuth && isLogged && to.path === '/') {
      return next('/tabs-semilla')
    }

    setTimeout(() => {
      if(requiresAuth && !isLogged) {
        next('/login')
      }else {
        next()
      }
    },200)

  })

  return Router
}
