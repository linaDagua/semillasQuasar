
const routes = [
  {
    path: '/',
    component: () => import('@/layouts/AppLayout.vue'),
    children: [
      { path: '', component: () => import('@/pages/Index.vue') },
      { path: 'login', component: () => import('@/pages/Login.vue') },
      { path: 'video', component: () => import('@/pages/Video.vue'), meta: { requiresAuth: true }},
      { path: 'news', component: () => import('@/pages/News.vue') , meta: { requiresAuth: true }},
      { path: 'news/:id', name: 'news-detail', component: () => import('@/pages/NewsDetail.vue'), meta: { requiresAuth: true }},
      { path: 'register', component: () => import('@/pages/Register.vue') },
      { path: 'semilla', component: () => import('@/pages/Semilla.vue'), meta: { requiresAuth: true }},
      { path: 'tabs-semilla', component: () => import('@/pages/TabsSemilla.vue'), meta: { requiresAuth: true }},
      { path: 'semilla/datos-culturales', component: () => import('@/pages/SemillaDatoCultural.vue'), meta: { requiresAuth: true }},
      { path: 'madre-gestante', component: () => import('@/pages/MadreGestante.vue'), meta: { requiresAuth: true }},
      { path: 'familia', component: () => import('@/pages/Familia.vue'), meta: { requiresAuth: true }},
      { path: 'lectorpdf', component: () => import('@/components/LectorPDF.vue'), meta: { requiresAuth: true }},
      { path: 'pdf', component: () => import('@/pages/VueHtml2pdf.vue') },
      { path: 'seguimiento', component: () => import('@/pages/DatosSeguimientoSemilla.vue') },
      { path: 'chart', component: () => import('@/pages/Chart.vue'), meta: { requiresAuth: true }}
    ]
  }
]

// Always leave this as last one
if (process.env.MODE !== 'ssr') {
  routes.push({
    path: '*',
    component: () => import('@/pages/Error404.vue')
  })
}

export default routes
