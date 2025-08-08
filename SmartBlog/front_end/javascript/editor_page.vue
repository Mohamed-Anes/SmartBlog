<template>

    <!-- <MdEditor v-model="someText"/> -->
    <MdEditor :value="someText" @input="updateMd"/>

    <pre class="p-4 bg-gray-300 mt-12">{{ someText }}</pre>

</template>

<script>

    import MdEditor from './md_editor.vue';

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
        methods: {
            updateMd (data) {
                this.someText = "Hello " + String(data)
            }
        }
    }
</script>
