/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'slido-blue': '#007BFF',
        'slido-green': '#28A745',
        'slido-red': '#DC3545',
        'slido-yellow': '#FFC107',
        'slido-purple': '#6F42C1',
        'slido-teal': '#20C997',
        'slido-gray': '#6C757D',
        'slido-light-gray': '#F8F9FA',
        'slido-dark-gray': '#343A40',
      },
    },
  },
  plugins: [],
};
