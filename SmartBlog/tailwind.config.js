// import typography from '@tailwindcss/typography'

// export default {
//   content: ['./front_end/**/*.{html,js,vue}'],
//   theme: {
//     extend: {},
//   },
//   plugins: {typography,},
// };

// tailwind.config.js
import typography from '@tailwindcss/typography'

export default {
  content: ['./front_end/**/*.{html,js,vue}'],
  theme: {
    extend: {},
  },
  plugins: {
    typography,
  },
  safelist: [
    'prose',
  ],
}
