// 详情页：从链接参数读取对应菜谱。
const type = new URLSearchParams(window.location.search).get("dish") || "tomato";
const recipe = Object.hasOwn(recipes, type) ? recipes[type] : null;

if (!recipe) {
    document.getElementById("not-found").hidden = false;
    document.getElementById("detail-content").hidden = true;
} else {
    const setText = (id, value) => document.getElementById(id).textContent = value;
    document.title = recipe.name + " - 新手学做饭";
    setText("recipe-name", recipe.name);
    setText("recipe-category", recipe.category);
    setText("recipe-description", recipe.description);
    setText("recipe-time", recipe.time + " · " + recipe.steps.length + "步");
    setText("recipe-tips", recipe.tips);
    const image = document.getElementById("recipe-image");
    image.src = recipe.image;
    image.alt = recipe.name + "成品参考图";
    function renderItems(id, items) {
        const list = document.getElementById(id);
        items.forEach(text => {
            const li = document.createElement("li");
            li.textContent = text;
            list.appendChild(li);
        });
    }
    renderItems("ingredient-list", recipe.ingredients);
    renderItems("step-list", recipe.steps);
}
