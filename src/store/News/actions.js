import Vue from 'vue'

export function paginatedNews({state}) {
    //tomar noticias desde el inicio, hasta el inicio mas limite
    return Vue.prototype.$axios.get(`news?_start=${state.start}&_end=${parseInt(state.start) + parseInt(state.limit)}`)
}

export function allNews(){
    return Vue.prototype.$axios.get(`news`)
}

export function guardarBeneficiario(){
    return Vue.prototype.$axios.get(`news`)
}