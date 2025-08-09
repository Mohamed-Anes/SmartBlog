<template>

        <div class="flex flex-wrap">
            <button @click="wrapSelection('**', '**')" class="button border-2 border-gray-300 rounded-lg px-3 py-1 mb-3 mr-3 hover:border-green-300">
                <font-awesome-icon :icon="['fas', 'bold']" />
            </button>
            <button @click="wrapSelection('_', '_')" class="button border-2 border-gray-300 rounded-lg px-3 py-1 mb-3 mr-3 hover:border-green-300">
                <font-awesome-icon :icon="['fas', 'italic']" />
            </button>
            <button @click="wrapSelection('# ', '')" class="button border-2 border-gray-300 rounded-lg px-3 py-1 mb-3 mr-3 hover:border-green-300">
                <font-awesome-icon :icon="['fas', 'heading']" />
            </button>
            <button @click="wrapSelection('> ', '')" class="button border-2 border-gray-300 rounded-lg px-3 py-1 mb-3 mr-3 hover:border-green-300">
                <font-awesome-icon :icon="['fas', 'greater-than']" />
                <!-- <font-awesome-icon :icon="['fas', 'feather']" /> -->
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
    
        <textarea
            ref="textarea"
            @input="onInput"
            v-model="innerValue"
            contenteditable="true"
            class="md-output w-1/2 h-96 outline-none border-2 p-4 rounded-1g border-gray-300 focus:border-green-300"
        />

</template>

<script>

    export default {
        name: 'MdEditor',
        props: {
            value: String
        },
        emits: ['input'],
        data() {
            return {
                // innerValue: Marked.parse(this.value),
                innerValue: this.value,
            }
        },
        methods: {
            onInput (event) {
                this.$emit('input', this.innerValue)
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
            },

            wrapSelection(before, after) {
                const el = this.$refs.textarea;
                const start = el.selectionStart;
                const end = el.selectionEnd;
                const selected = this.innerValue.slice(start, end);
                const newText =
                    this.innerValue.slice(0, start) +
                    before +
                    selected +
                    after +
                    this.innerValue.slice(end);
                this.innerValue = newText;
                // restore selection
                this.$nextTick(() => {
                    el.focus();
                    el.selectionStart = start + before.length;
                    el.selectionEnd = end + before.length;
                });
                this.$emit('input', this.innerValue)
            },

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