// Ids match the [data-theme] blocks in index.css and the pre-paint script in
// index.html, which applies the saved theme before the first render.
export const themes = [
  { id: "obsidian", name: "Obsidian", canvas: "#070A14" },
  { id: "monochrome", name: "Monochrome", canvas: "#000000" },
  { id: "light", name: "Light Studio", canvas: "#F8FAFC" },
];

export const getTheme = () => document.documentElement.dataset.theme || themes[0].id;

export const applyTheme = (id) => {
  document.documentElement.dataset.theme = id;
  document
    .querySelector('meta[name="theme-color"]')
    .setAttribute("content", themes.find((theme) => theme.id === id).canvas);
  try {
    localStorage.setItem("theme", id);
  } catch {
    // storage can be blocked; the theme then lasts for this visit only
  }
};
