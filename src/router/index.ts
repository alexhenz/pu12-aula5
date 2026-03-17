import { createRouter, createWebHistory } from "vue-router";
import AdminLayout from "../layouts/AdminLayout.vue";
import ConsumerLayout from "../layouts/ConsumerLayout.vue";
import AdminProductsView from "../views/admin/AdminProductsView.vue";
import AdminReportsView from "../views/admin/AdminReportsView.vue";
import CheckoutView from "../views/CheckoutView.vue";
import HomeView from "../views/HomeView.vue";
import ProductDetailsView from "../views/ProductDetailsView.vue";
import { sessionStore } from "../stores/session.store";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      component: ConsumerLayout,
      children: [
        {
          path: "",
          name: "home",
          component: HomeView,
          meta: { breadcrumb: "Home" }
        },
        {
          path: "produto/:id",
          name: "product-details",
          component: ProductDetailsView,
          meta: { breadcrumb: "Detalhes" }
        },
        {
          path: "checkout",
          name: "checkout",
          component: CheckoutView,
          meta: { requiresAuth: true, breadcrumb: "Checkout" }
        }
      ]
    },
    {
      path: "/admin",
      component: AdminLayout,
      meta: { requiresAuth: true, role: "ADMIN", breadcrumb: "Admin" },
      children: [
        {
          path: "",
          redirect: { name: "admin-products" }
        },
        {
          path: "produtos",
          name: "admin-products",
          component: AdminProductsView,
          meta: { breadcrumb: "Produtos" }
        },
        {
          path: "relatorios",
          name: "admin-reports",
          component: AdminReportsView,
          meta: { breadcrumb: "Relatorios" }
        }
      ]
    }
  ]
});

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !sessionStore.isAuthenticated()) {
    return {
      name: "home",
      query: { denied: "auth" }
    };
  }

  if (to.meta.role && !sessionStore.hasRole(to.meta.role as "ADMIN" | "CUSTOMER")) {
    return {
      name: "home",
      query: { denied: "role" }
    };
  }

  return true;
});

export default router;
