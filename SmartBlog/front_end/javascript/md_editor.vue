<template>

    <div class="p-5">
        <div class="flex flex-wrap">
            <button @click="applyBold" class="button border-2 border-gray-300 rounded-lg px-3 py-1 mb-3 mr-3 hover:border-green-300">
                <font-awesome-icon :icon="['fas', 'bold']" />
            </button>
            <button @click="applyItalic" class="button border-2 border-gray-300 rounded-lg px-3 py-1 mb-3 mr-3 hover:border-green-300">
                <font-awesome-icon :icon="['fas', 'italic']" />
            </button>
            <button @click="applyHeading" class="button border-2 border-gray-300 rounded-lg px-3 py-1 mb-3 mr-3 hover:border-green-300">
                <font-awesome-icon :icon="['fas', 'heading']" />
            </button>
            <button @click="applyUl" class="button border-2 border-gray-300 rounded-lg px-3 py-1 mb-3 mr-3 hover:border-green-300">
                <font-awesome-icon :icon="['fas', 'list-ul']" />
            </button>
            <button @click="applyOl" class="button border-2 border-gray-300 rounded-lg px-3 py-1 mb-3 mr-3 hover:border-green-300">
                <font-awesome-icon :icon="['fas', 'list-ol']" />
            </button>
            <button @click="undo" class="button border-2 border-gray-300 rounded-lg px-3 py-1 mb-3 mr-3 hover:border-green-300">
                <font-awesome-icon :icon="['fas', 'undo']" />
            </button>
            <button @click="redo" class="button border-2 border-gray-300 rounded-lg px-3 py-1 mb-3 mr-3 hover:border-green-300">
                <font-awesome-icon :icon="['fas', 'redo']" />
            </button>
        </div>
    
        <div
            @input="onInput"
            v-html="innerValue"
            contenteditable="true"
            class="md-output outline-none border-2 p-4 rounded-1g border-gray-300 focus:border-green-300"
        />

    </div>
</template>

<script setup>
    const props = defineProps({
        value: String
    });
</script>

<script>

    import { Marked } from '@ts-stack/markdown'
    import TurndownService from 'turndown'
    import { defineEmits } from 'vue';

    const emit = defineEmits(['input',]);

    export default {
        name: 'MdEditor',
        props: {
            value: String
        },
        emits: ['input'],
        data() {
            return {
                innerValue: Marked.parse(this.value) || '<p><br></p>',
            }
        },
        methods: {
            onInput (event) {
                const turndown = new TurndownService({
                    emDelimiter : '_',
                    linkStyle : 'inlined',
                    headingStyle : 'atx'
                })

                this.$emit('input', turndown.turndown(event.target.innerHTML))
            },
            applyBold () {
                document.execCommand('bold')
            },
            applyItalic() {
                document.execCommand('italic')
            },
            applyHeading() {
                document.execCommand('formatBlock', false, '<h1>')
            },
            applyUl() {
                document.execCommand('insertUnorderedList')
            },
            applyOl() {
                document.execCommand('insertOrderedList')
            },
            undo() {
                document.execCommand('undo')
            },
            redo() {
                document.execCommand('redo')
            },
            mounted() {
                document.execCommand('defaultParagraphSeparator', false, 'p')
            }

        }
    }
</script>

<style>
@reference "tailwindcss";

.md-output h1 {
    @apply text-2xl;
    @apply font-bold;
    @apply pb-4;
}
.md-output p {
    @apply pb-4;
}
.md-output p {
    @apply pb-4;
}
.md-output ul {
    @apply ml-6;
    @apply list-disc;
}
.md-output ol {
    @apply ml-6;
    @apply list-decimal;
}

</style>