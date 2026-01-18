import { createRequire } from 'module';

const require = createRequire(import.meta.url);


export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};
