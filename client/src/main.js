import { createApp, h } from 'vue'
import App from './App.vue'
import withVersionCheck  from '@/utils/withVersionCheck'

const AppWithVersionCheck = withVersionCheck(App)


createApp({
    render() {
        return h(AppWithVersionCheck)
    }
}).mount('#app')

