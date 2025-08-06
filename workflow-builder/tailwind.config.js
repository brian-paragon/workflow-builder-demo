/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'paragon-blue': '#057ACF',
        'hubspot-orange': '#F67600',
        'slack-purple': '#4A154B',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}