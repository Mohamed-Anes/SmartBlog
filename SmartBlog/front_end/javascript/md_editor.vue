<template>
    <div div class="flex flex-row gap-2 px-4">
        <button @click="wrapSelection('**', '**')"
            class="button border-2 border-gray-300 rounded-lg px-3 py-1 mb-3 mr-3 hover:border-green-300">
            <font-awesome-icon :icon="['fas', 'bold']" />
        </button>
        <button @click="wrapSelection('_', '_')"
            class="button border-2 border-gray-300 rounded-lg px-3 py-1 mb-3 mr-3 hover:border-green-300">
            <font-awesome-icon :icon="['fas', 'italic']" />
        </button>
        <button @click="wrapSelection('# ', '')"
            class="button border-2 border-gray-300 rounded-lg px-3 py-1 mb-3 mr-3 hover:border-green-300">
            <font-awesome-icon :icon="['fas', 'heading']" />
        </button>
        <button @click="wrapSelection('> ', '')"
            class="button border-2 border-gray-300 rounded-lg px-3 py-1 mb-3 mr-3 hover:border-green-300">
            <font-awesome-icon :icon="['fas', 'greater-than']" />
            <!-- <font-awesome-icon :icon="['fas', 'feather']" /> -->
        </button>
        <button @click="applyUl"
            class="button border-2 border-gray-300 rounded-lg px-3 py-1 mb-3 mr-3 hover:border-green-300">
            <font-awesome-icon :icon="['fas', 'list-ul']" />
        </button>
        <button @click="applyOl"
            class="button border-2 border-gray-300 rounded-lg px-3 py-1 mb-3 mr-3 hover:border-green-300">
            <font-awesome-icon :icon="['fas', 'list-ol']" />
        </button>
        <button @click="undo"
            class="button border-2 border-gray-300 rounded-lg px-3 py-1 mb-3 mr-3 hover:border-green-300">
            <font-awesome-icon :icon="['fas', 'undo']" />
        </button>
        <button @click="redo"
            class="button border-2 border-gray-300 rounded-lg px-3 py-1 mb-3 mr-3 hover:border-green-300">
            <font-awesome-icon :icon="['fas', 'redo']" />
        </button>
    </div>
    <div class="flex gap-4 p-4">

        <textarea ref="textarea" @input="onInput" v-model="raw_text" contenteditable="true"
            class="md-output w-1/2 h-96 outline-none border-2 p-4 rounded-1g border-gray-300 focus:border-green-300" />

        <div v-html="parsed_text" class="prose prose-h1:text-2xl! prose-h1:font-bold! prose-h1:pb-10! prose-p:pb-4 prose-ul:ml-6 prose-ul:list-disc prose-ol:ml-6 prose-ol:list-decimal prose-blockquote:text-gray-300 w-1/2 h-96 border p-2 overflow-auto"></div>

    </div>

    <div class="prose">
      <h1>My Blog Post Title</h1>
      <p>This is a paragraph of content.</p>
      <ul>
        <li>List item 1</li>
        <li>List item 2</li>
      </ul>
    </div>
</template>

<script>

import { parse } from 'marked';
// import '../styles/main.css'

export default {
    name: 'MdEditor',
    emits: ['input'],
    data() {
        return {
            raw_text: "# Hello, world! \n**Lorem ipsum dolor** _sit amet_ \n* Some \n* Unordered \n* List \n1. Some \n1. Ordered \n1. List \n",
            // parsed_text: String,
        }
    },
    computed: {
        parsed_text() {
            // return turndown.turndown(this.someText)
            return parse(this.raw_text)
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
    }
}

</script>


<!-- 
<style scoped>
/* @reference "tailwindcss"; */

:deep(.md-output h1) {
    @apply text-2xl;
    @apply font-bold;
    @apply pb-4;
}

:deep(.md-output p) {
    @apply pb-4;
}

:deep(.md-output p) {
    @apply pb-4;
}

:deep(.md-output ul) {
    @apply ml-6;
    @apply list-disc;
}

:deep(.md-output ol) {
    @apply ml-6;
    @apply list-decimal;
}
</style> -->