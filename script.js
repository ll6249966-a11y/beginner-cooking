// 首页：从菜谱数据生成卡片，搜索与筛选作用于全部菜谱。
const list = document.getElementById("recipe-list");
const search = document.getElementById("search-input");
const categories = [...document.querySelectorAll("[data-category]")];
const times = [...document.querySelectorAll("[data-time]")];
const countLabel = document.getElementById("recipe-count");
const clear = document.getElementById("clear-filters");
const empty = document.getElementById("empty-message");
const moreRow = document.getElementById("load-more-row");
const progress = document.getElementById("load-progress");
const more = document.getElementById("load-more");
const pageSize = 12;
const allRecipes = Object.entries(recipes);
let category = "全部";
let time = "all";
let limit = pageSize;

function getMatches() {
    const keyword = search.value.trim().toLowerCase();
    return allRecipes.filter(([, recipe]) => {
        const minutes = parseInt(recipe.time, 10);
        return recipe.name.toLowerCase().includes(keyword)
            && (category === "全部" || recipe.category === category)
            && (time === "all" || (time === "long" ? minutes > 30 : minutes <= Number(time)));
    });
}

function makeCard(id, recipe) {
    const card = document.createElement("a");
    card.className = "recipe-card";
    card.href = "recipe.html?dish=" + encodeURIComponent(id);
    card.setAttribute("aria-label", "查看" + recipe.name + "菜谱");
    const img = document.createElement("img");
    img.src = recipe.image;
    img.alt = recipe.name + "成品参考图";
    img.loading = "lazy";
    img.decoding = "async";
    const content = document.createElement("div");
    content.className = "card-content";
    const title = document.createElement("h3");
    title.textContent = recipe.name;
    const info = document.createElement("p");
    info.className = "card-info";
    const tag = document.createElement("span");
    tag.className = "method-tag";
    tag.textContent = recipe.category;
    const details = document.createElement("span");
    details.textContent = parseInt(recipe.time, 10) + "分钟 · " + recipe.steps.length + "步";
    info.append(tag, details);
    content.append(title, info);
    card.append(img, content);
    return card;
}

function render(append = false) {
    const matched = getMatches();
    const shown = Math.min(matched.length, limit);
    const from = append ? list.children.length : 0;
    if (!append) list.replaceChildren();
    const fragment = document.createDocumentFragment();
    matched.slice(from, shown).forEach(([id, r]) => fragment.append(makeCard(id, r)));
    list.append(fragment);
    const isFiltered = search.value.trim() || category !== "全部" || time !== "all";
    countLabel.textContent = (!isFiltered ? "全部菜谱" : category !== "全部" ? category + "类菜谱" : "筛选结果")
        + " · 共 " + matched.length + " 道";
    empty.hidden = matched.length !== 0;
    clear.hidden = !isFiltered;
    moreRow.hidden = shown >= matched.length;
    progress.textContent = "已展示 " + shown + " / " + matched.length + " 道";
    categories.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.category === category)));
    times.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.time === time)));
}

function reset() {
    search.value = "";
    category = "全部";
    time = "all";
    limit = pageSize;
    render();
}

search.addEventListener("input", () => { limit = pageSize; render(); });
document.querySelector(".search-form").addEventListener("submit", event => {
    event.preventDefault();
    render();
    document.getElementById("recipes").scrollIntoView({ block: "start" });
});
categories.forEach(button => button.addEventListener("click", () => {
    category = category === button.dataset.category ? "全部" : button.dataset.category;
    limit = pageSize;
    render();
}));
times.forEach(button => button.addEventListener("click", () => {
    time = button.dataset.time;
    limit = pageSize;
    render();
}));
more.addEventListener("click", () => { limit += pageSize; render(true); });
clear.addEventListener("click", reset);
document.getElementById("empty-reset").addEventListener("click", reset);
render();
