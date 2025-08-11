<template>
    <textarea ref="markdown_editor"></textarea>
</template>

<script>

import EasyMDE from 'easymde';


export default {
    name: 'MdEditor',
    emits: ['input'],
    data() {
        return {
            easyMDE: null,
        }
    },
    // computed: {
    //     parsed_text() {
    //         return parse(this.easyMDE.value())
    //     }
    // },
    methods: {
        onInput(event) {
            // this.$emit('input', this.raw_text)
        },
    },
    mounted() {
        this.easyMDE = new EasyMDE({
            element: this.$refs.markdown_editor,
            autofocus: true,
            autosave: {
                enabled: true,
                uniqueId: "MdEditor1",
                delay: 1000,
                submit_delay: 5000,
                timeFormat: {
                    locale: 'en-US',
                    format: {
                        year: 'numeric',
                        month: 'long',
                        day: '2-digit',
                        hour: '2-digit',
                        minute: '2-digit',
                    },
                },
                text: "Autosaved: "
            },
            toolbar: ["bold", "italic", "heading", "|", "quote", "code", "unordered-list", "ordered-list", "|", "horizontal-rule", "link", "image", "table", "|", "undo", "redo", "|", "preview", "side-by-side", "fullscreen", "|", "guide"]

        })
    },
    unmounted() {
        if (this.easyMDE) {
            this.easyMDE.toTextArea()
        }
    }
}

</script>