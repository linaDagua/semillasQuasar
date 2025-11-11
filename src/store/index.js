import Vue from 'vue'
import Vuex from 'vuex'

import VuexPersistence from 'vuex-persist'
import localforage from 'localforage'
import createPersistedState from 'vuex-persistedstate'

import auth from './Auth'
import app from './App'
import api from './Api'
import news from './News'

Vue.use(Vuex)

Vue.filter('capitalize', function (value) {
  if (!value) return ''
  value = value.toString()
  return value.charAt(0).toUpperCase() + value.slice(1)
})
const vuexLocal = new VuexPersistence({
  storage: localforage,
  key: 'semillas_app'
})

/*
 * If not building with SSR mode, you can
 * directly export the Store instantiation
 */

export default function (/* { ssrContext } */) {
  const Store = new Vuex.Store({
    modules: {
      auth,
      app,
      api,
      news
    },
    plugins: [vuexLocal.plugin, createPersistedState()]
  })

  return Store
}
