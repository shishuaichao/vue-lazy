import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import 'vant/lib/index.css';
import Vant from 'vant';
import lazyLoad from './directives/lazyLoad.ts'
import langPressShowAll from './directives/langPressShowAll.ts';
const app = createApp(App)
app.use(Vant)
// app.use(Lazyload, {
//   lazyComponent: true,
// });
app.directive('lazy', lazyLoad);
app.directive('longpress-ellipsis', langPressShowAll);
app.mount('#app')
