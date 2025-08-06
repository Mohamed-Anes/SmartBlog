
const path = require('path')
const { VueLoaderPlugin } = require('vue-loader')

module.exports = {
    entry: {
        index_app: './front_end/javascript/index_app.js',
        md_editor_app: './front_end/javascript/md_editor_app.js',
    }, // path to input file
    output: {
        filename: '[name].bundle.js', // bundle file name
        path: path.resolve(__dirname, './static/js'),
    },
    module: {
        rules: [
            {
                test: /\.vue$/,
                loader: 'vue-loader',
                // use: [
                // 'vue-loader',
                // 'postcss-loader',
                // ]
            },
            // this will apply to both plain `.js` files
            // AND `<script>` blocks in `.vue` files
            {
                test: /\.js$/,
                exclude: /node_modules/,
                loader: 'babel-loader',
                // use: [
                // 'babel-loader',
                // 'postcss-loader',
                // ]
            },
            // this will apply to both plain `.css` files
            // AND `<style>` blocks in `.vue` files
            {
                test: /\.css$/,
                use: [
                'vue-style-loader',
                'css-loader',
                'postcss-loader',
                ]
            }
        ]
    },
    plugins: [
        new VueLoaderPlugin()
    ],
    resolve: {
        // alias: {
        //     vue$: 'vue/dist/vue.esm-bundler.js',
        //     },
        extensions: ['.js', '.vue'],
    }
}


