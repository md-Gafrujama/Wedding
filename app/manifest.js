export default function manifest() {
  return {
    name: "Gafrujama & Sanjeeda Wedding",
    short_name: "Our Wedding",
    start_url: "/",
    display: "fullscreen",
    display_override: ["fullscreen", "standalone"],
    orientation: "portrait",
    background_color: "#6b1127",
    theme_color: "#6b1127",
    icons: [192, 512].map((s) => ({
      src: `/icon-${s}.png`,
      sizes: `${s}x${s}`,
      type: "image/png",
      purpose: "any"
    }))
  };
}
