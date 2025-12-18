module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: "#3B82F6",
          DEFAULT: "#2563EB",
        },
        secondary: {
          green: "#baf1dfff",
          amber: "#F59E0B",
        },
        neutral: {
          light: "#F3F4F6",
          charcoal: "#1F2937",
        }
      }
    },
  },
  plugins: [],
}
