import Vue from 'vue'
import axios from 'axios'

Vue.prototype.$axios = axios
const token = localStorage.getItem('token')
const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer '+token
  }
})
Vue.prototype.$api = api

export { axios, api }
