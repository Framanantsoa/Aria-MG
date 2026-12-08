import { createApp } from 'vue';
import { createHead } from '@unhead/vue/client';
import { MotionPlugin } from '@vueuse/motion';
import './style.css';
import App from './App.vue';
import router, { initRouterSeo } from './router/index.js';
import i18n from './i18n/index.js';

const app = createApp(App);

app.use(router);
app.use(createHead());
app.use(MotionPlugin);
app.use(i18n);

initRouterSeo(app);

app.mount('#app');
