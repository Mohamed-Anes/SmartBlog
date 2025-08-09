<template>

    <!-- <MdEditor v-model="someText"/> -->
    <MdEditor :value="someText" @input="updateMd"/>

    <pre v-html="parsed_text" class="w-1/2 h-96 border p-2 overflow-auto prose"></pre>

</template>

<script>

    import MdEditor from './md_editor.vue';
    import { parse } from 'marked';

    export default {
        name: 'EditorPage',
        components: {
            MdEditor,
        },
        data () {
            return {
                someText: "# Hello, world! \n**Lorem ipsum dolor** _sit amet_ \n* Some \n* Unordered \n* List \n1. Some \n1. Ordered \n1. List \n",
            }
        },
        computed: {
            parsed_text() {
                // return turndown.turndown(this.someText)
                return parse(this.someText)
            }
        },
        methods: {
            updateMd (data) {
                this.someText = String(data)
            }
        }
    }
</script>
