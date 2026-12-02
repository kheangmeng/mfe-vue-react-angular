import DashboardLayout from '@/layouts/DashboardLayout.vue'
import CreatePage from '@/pages/products/CreatePage.vue'
import EditPage from '@/pages/products/EditPage.vue'
import ViewPage from '@/pages/products/ViewPage.vue'
import ListPage from '@/pages/products/ListPage.vue'

export default [
  {
    path: '/dashboard/products',
    name: 'products',
    children: [
      {
        path: '',
        name: 'list-product',
        component: ListPage,
      },
      {
        path: 'create',
        name: 'create-product',
        component: CreatePage,
      },
      {
        path: ':id',
        name: 'view-product',
        component: ViewPage,
      },
      {
        path: ':id/edit',
        name: 'edit-product',
        component: EditPage,
      },
    ],
  },
]
