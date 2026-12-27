const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', name: 'home', component: () => import('@/pages/HomePage.vue') },
      { path: 'story', name: 'story', component: () => import('@/pages/StoryPage.vue') },
      { path: 'map', name: 'map', component: () => import('@/pages/MapPage.vue') },
      { path: 'herbs/:id?', name: 'herbs', component: () => import('@/pages/HerbsPage.vue') },
      { path: 'learn', name: 'learn', component: () => import('@/pages/LearnPage.vue') },
      { path: 'learn/:id', name: 'lesson', component: () => import('@/pages/LessonPage.vue') },
      { path: 'journal', name: 'journal', component: () => import('@/pages/JournalPage.vue') }
    ]
  },
  { path: '/:catchAll(.*)*', component: () => import('@/pages/ErrorNotFound.vue') }
]

export default routes
