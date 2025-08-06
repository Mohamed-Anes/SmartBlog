<template>

    <div>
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

<script>
    export default {
        name: 'MdEditor',
        props: ['value'],
        data() {
            return {
                innerValue: this.value
            }
        },
        methods: {
            onInput (event) {
                this.$emit('input', event.target.innerHTML)
            }
        }
    }
</script>