import { createWebHashHistory, createRouter } from 'vue-router'
import DefaultLayout from '../pages/client/DefaultLayout.vue'
import Home from '../pages/client/Home.vue'
import About from '../pages/client/About.vue'
import Product from '../pages/client/Product.vue'
import ProductDetail from '../pages/client/ProductDetail.vue'
import Contact from '../pages/client/Contact.vue'
import Blog from '../pages/blog.vue'
import Login from '../pages/client/Login.vue'
import Register from '../pages/client/Register.vue'
import AdminLayout from '../pages/amin/AdminLayout.vue'
import Dashboard from '../pages/amin/Dashboard.vue'

// New imports
import CategoryManager from '../pages/amin/CategoryManager.vue'
import PostManager from '../pages/amin/PostManager.vue'
import UserManager from '../pages/amin/UserManager.vue'
import PostDetail from '../pages/client/PostDetail.vue'
import Profile from '../pages/client/Profile.vue'
import CreatePost from '../pages/client/CreatePost.vue'
import EditPost from '../pages/client/EditPost.vue'

const routes = [
    {
        path: '/',
        component: DefaultLayout,
        children: [
            {
                path: '',
                component: Home
            },
            {
                path: 'login',
                component: Login
            },
            {
                path: 'register',
                component: Register
            },
            {
                path: 'about',
                component: About
            },
            {
                path: 'product',
                component: Product
            },
            {
                path: 'product/:id',
                component: ProductDetail
            },
            {
                path: 'blog',
                component: Blog
            },
            {
                path: 'contact',
                component: Contact
            },
            {
                path: 'post/:id',
                component: PostDetail
            },
            {
                path: 'profile',
                component: Profile
            },
            {
                path: 'create-post',
                component: CreatePost
            },
            {
                path: 'edit-post/:id',
                component: EditPost
            }
        ]
    },
    {
        path: '/admin',
        component: AdminLayout,
        children: [
            {
                path: '',
                redirect: '/admin/dashboard'
            },
            {
                path: 'dashboard',
                component: Dashboard,
            },
            {
                path: 'categories',
                component: CategoryManager
            },
            {
                path: 'posts',
                component: PostManager
            },
            {
                path: 'users',
                component: UserManager
            }
        ]
    }
 ]

export const router = createRouter({
  history: createWebHashHistory(),
  routes,
})