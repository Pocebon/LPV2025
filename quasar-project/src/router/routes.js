const routes = [
  // 🔹 Tela de Login (página inicial)
  {
    path: '/',
    component: () => import('pages/LoginPage.vue')
  },

  // 🔹 Demais páginas dentro do layout principal
  {
    path: '/app',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: 'dashboard', component: () => import('pages/DashboardPage.vue') },
      { path: 'user', component: () => import('pages/UserPage.vue') },
      { path: 'emprestimo', component: () => import('pages/EmprestimoPage.vue') },
      { path: 'autor', component: () => import('pages/AutorPage.vue') },
      { path: 'editora', component: () => import('pages/EditoraPage.vue') },
      { path: 'livro', component: () => import('pages/LivroPage.vue') },
      // você pode adicionar mais:
      // { path: 'usuarios', component: () => import('pages/UsuariosPage.vue') },
      // { path: 'livros', component: () => import('pages/LivrosPage.vue') },
    ]
  },

  // 🔹 Página 404
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default routes
