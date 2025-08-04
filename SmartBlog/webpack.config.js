const path = require('path')
// webpack.config.js
const { VueLoaderPlugin } = require('vue-loader')
// const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    entry: './front_end/javascript/main.js', // path to input file
    output: {
        filename: 'index_bundle.js', // bundle file name
        path: path.resolve(__dirname, './static/js'),
    },
    module: {
        rules: [
            {
                test: /\.vue$/,
                loader: 'vue-loader'
            },
            // this will apply to both plain `.js` files
            // AND `<script>` blocks in `.vue` files
            {
                test: /\.js$/,
                exclude: /node_modules/,
                loader: 'babel-loader'
            },
            // this will apply to both plain `.css` files
            // AND `<style>` blocks in `.vue` files
            {
                test: /\.css$/,
                use: [
                'vue-style-loader',
                'css-loader'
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


