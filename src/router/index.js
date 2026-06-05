import { createRouter, createWebHistory } from "vue-router"

// Pages (sahifalar)
import StudentPanel from "../components/student/StudentPanel.vue"
import NotFound from "../views/NotFound.vue"

const routes = [

{
path: "/",
name: "home",
redirect: "/student"
},

{
path: "/student",
name: "student",
component: StudentPanel
},

{
path: "/:pathMatch(.*)*",
name: "notfound",
component: NotFound
}

]

const router = createRouter({

history: createWebHistory(),
routes

})

export default router