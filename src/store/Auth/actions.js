import Vue from 'vue'
import { api } from "boot/axios";

export function loginIntoApp (context,user) {
  return api.post('login',user)
}

export function registerIntoApp (context,user) {
  return api.post('register',user)
}
