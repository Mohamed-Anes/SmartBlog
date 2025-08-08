/* add fontawesome core */
import { library } from '@fortawesome/fontawesome-svg-core'

/* import all the icons in Free Solid, Free Regular, and Brands styles */
import { fas } from '@fortawesome/free-solid-svg-icons'
// import { far } from '@fortawesome/free-regular-svg-icons'
// import { fab } from '@fortawesome/free-brands-svg-icons'

import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';

library.add(fas)

import '../styles/main.css'; // Import your main CSS file

import { createApp } from 'vue';
import Editor from './editor_page.vue'
import md_editor from './md_editor.vue';

const app = createApp(Editor);
const edit_app = createApp(md_editor);

app.component('MdEditor', md_editor)
app.component('font-awesome-icon', FontAwesomeIcon);
app.mount('#md-editor');


