<template>
    
    <textarea ref="markdown_editor"></textarea>

</template>

<script>

import { parse } from 'marked';
import EasyMDE from 'easymde';


export default {
    name: 'MdEditor2',
    emits: ['input'],
    data() {
        return {
            raw_text: "# Hello, world! \n**Lorem ipsum dolor** _sit amet_ \n* Some \n* Unordered \n* List \n1. Some \n1. Ordered \n1. List \n",
            easyMDE: null,
        }
    },
    computed: {
        parsed_text() {
            // return turndown.turndown(this.someText)
            return parse(this.easyMDE.value())
        }
    },
    methods: {
        onInput(event) {
            // this.$emit('input', this.raw_text)
        },
        wrapSelection(before, after) {
            const el = this.$refs.textarea;
            const start = el.selectionStart;
            const end = el.selectionEnd;
            const selected = this.raw_text.slice(start, end);
            const newText =
                this.raw_text.slice(0, start) +
                before +
                selected +
                after +
                this.raw_text.slice(end);
            this.raw_text = newText;
            // restore selection
            this.$nextTick(() => {
                el.focus();
                el.selectionStart = start + before.length;
                el.selectionEnd = end + before.length;
            });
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