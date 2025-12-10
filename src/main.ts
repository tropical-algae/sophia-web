import { createApp } from 'vue'
import '@/styles/base.css'
import App from '@/App.vue'
import router from '@/router'
import { createPinia } from 'pinia'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js'
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";


gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin, ScrollSmoother);

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')
