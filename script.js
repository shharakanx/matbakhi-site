const recipes = [
{
id: 1,
title: "كبسة الدجاج",
category: "الأكلات",
image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600",
ingredients: ["دجاجة مقطعة", "كوبان أرز", "بصلة", "طماطم", "بهارات كبسة", "ملح"],
steps: ["حمّر البصل في الزيت.", "أضف الدجاج والبهارات والطماطم.", "أضف الماء واترك الدجاج ينضج.", "أضف الأرز واتركه حتى ينضج."]
},
{
id: 2,
title: "المكرونة بالبشاميل",
category: "الأكلات",
image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
ingredients: ["مكرونة", "لحم مفروم", "حليب", "دقيق", "زبدة", "جبن"],
steps: ["اسلق المكرونة.", "اطبخ اللحم مع البصل.", "حضّر البشاميل بالحليب والدقيق والزبدة.", "ضع المكونات في صينية وأضف الجبن.", "أدخلها الفرن حتى تتحمر."]
},
{
id: 3,
title: "برجر اللحم",
category: "الأكلات",
image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
ingredients: ["خبز برجر", "لحم برجر", "جبن", "خس", "طماطم", "صوص"],
steps: ["اطبخ اللحم في المقلاة.", "حمّص الخبز.", "أضف الجبن والخضار واللحم.", "أضف الصوص وقدمه."]
},
{
id: 4,
title: "بيتزا الجبن",
category: "الأكلات",
image: "https://images.unsplash.com/photo-157 pizza",
ingredients: ["عجينة بيتزا", "صلصة طماطم", "جبن موزاريلا", "زيتون", "فلفل"],
steps: ["افرد العجينة.", "أضف الصلصة والجبن.", "ضع الإضافات.", "اخبزها حتى تنضج."]
},
{
id: 5,
title: "دجاج بالكريمة",
category: "الأكلات",
image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600",
ingredients: ["صدور دجاج", "كريمة طبخ", "ثوم", "زبدة", "ملح", "فلفل"],
steps: ["قطّع الدجاج.", "حمّره بالزبدة والثوم.", "أضف الكريمة والبهارات.", "اتركه حتى يتماسك الصوص."]
},
{
id: 6,
title: "كيكة الشوكولاتة",
category: "الكيك",
image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
ingredients: ["كوبان دقيق", "كوب سكر", "بيضتان", "كاكاو", "حليب", "ملعقة بيكنج باودر"],
steps: ["اخلط المكونات الجافة.", "أضف البيض والحليب.", "اخفق حتى يتجانس الخليط.", "اخبزها على 180 درجة حتى تنضج."]
},
{
id: 7,
title: "كيكة الفانيلا",
category: "الكيك",
image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600",
ingredients: ["دقيق", "سكر", "بيض", "حليب", "زيت", "فانيلا"],
steps: ["اخلط البيض والسكر.", "أضف الحليب والزيت والفانيلا.", "أضف الدقيق.", "اخبز الخليط حتى ينضج."]
},
{
id: 8,
title: "تشيز كيك",
category: "الحلويات",
image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600",
ingredients: ["بسكويت", "زبدة", "جبن كريمي", "سكر", "كريمة"],
steps: ["اطحن البسكويت واخلطه بالزبدة.", "ضعه في القالب.", "اخفق الجبن والسكر والكريمة.", "ضع الخليط فوق البسكويت.", "برده حتى يتماسك."]
},
{
id: 9,
title: "دونات السكر",
category: "الحلويات",
image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600",
ingredients: ["دقيق", "خميرة", "سكر", "حليب", "بيضة", "زبدة"],
steps: ["اخلط المكونات واعجنها.", "اترك العجينة حتى تختمر.", "شكّل الدونات.", "اقلها حتى تصبح ذهبية.", "غطها بالسكر."]
},
{
id: 10,
title: "براونيز",
category: "الحلويات",
image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600",
ingredients: ["شوكولاتة", "زبدة", "سكر", "بيض", "دقيق", "كاكاو"],
steps: ["ذوّب الشوكولاتة والزبدة.", "أضف السكر والبيض.", "أضف الدقيق والكاكاو.", "اخبز الخليط حتى ينضج."]
},
{
id: 11,
title: "بان كيك",
category: "الفطور",
image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=600",
ingredients: ["كوب دقيق", "بيضة", "حليب", "سكر", "بيكنج باودر"],
steps: ["اخلط المكونات.", "سخّن المقلاة.", "اسكب كمية من الخليط.", "اقلبها حتى تتحمر من الجهتين."]
},
{
id: 12,
title: "فرنش توست",
category: "الفطور",
image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=600",
ingredients: ["خبز توست", "بيضتان", "حليب", "قرفة", "سكر"],
steps: ["اخلط البيض والحليب والقرفة.", "اغمس التوست في الخليط.", "حمّره في المقلاة.", "قدمه مع العسل."]
},
{
id: 13,
title: "أومليت الجبن",
category: "الفطور",
image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600",
ingredients: ["بيضتان", "جبن", "ملح", "فلفل", "زبدة"],
steps: ["اخفق البيض مع الملح والفلفل.", "ضع الزبدة في المقلاة.", "أضف البيض والجبن.", "اطوه وقدمه."]
},
{
id: 14,
title: "عصير الفراولة",
category: "المشروبات",
image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=600",
ingredients: ["فراولة", "حليب", "سكر", "ثلج"],
steps: ["اغسل الفراولة.", "ضع جميع المكونات في الخلاط.", "اخلط حتى يصبح ناعمًا.", "قدمه باردًا."]
},
{
id: 15,
title: "موهيتو الليمون",
category: "المشروبات",
image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=600",
ingredients: ["ليمون", "نعناع", "ثلج", "سكر", "ماء غازي"],
steps: ["ضع الليمون والنعناع في الكأس.", "أضف السكر والثلج.", "أضف الماء الغازي.", "حرّك وقدمه."]
},
{
id: 16,
title: "حلى الأوريو",
category: "الحلويات الباردة",
image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600",
ingredients: ["بسكويت أوريو", "كريمة", "حليب", "جبن كريمي"],
steps: ["اطحن البسكويت.", "اخلط الكريمة والجبن.", "رتب طبقات البسكويت والكريمة.", "برده في الثلاجة."]
},
{
id: 17,
title: "كاسات التيراميسو",
category: "الحلويات الباردة",
image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600",
ingredients: ["بسكويت", "قهوة", "كريمة", "جبن ماسكاربوني", "كاكاو"],
steps: ["اغمس البسكويت في القهوة.", "اخلط الكريمة والجبن.", "رتب الطبقات في الكاسات.", "رش الكاكاو وضعها في الثلاجة."]
},
{
id: 18,
title: "مهلبية",
category: "الحلويات الباردة",
image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600",
ingredients: ["حليب", "نشا", "سكر", "فانيلا", "ماء ورد"],
steps: ["اخلط الحليب والنشا والسكر.", "ضع الخليط على النار مع التحريك.", "أضف الفانيلا وماء الورد.", "اسكبه في الكاسات وبرده."]
}
];

let favorites = JSON.parse(localStorage.getItem("matbakhiFavorites") || "[]");
let currentCategory = "الكل";
let showFavorites = false;

const grid = document.getElementById("recipes-grid");
const searchInput = document.getElementById("search-input");
const categoryBar = document.getElementById("categories-bar");
const modal = document.getElementById("recipe-modal");

function renderRecipes() {
    const search = searchInput.value.trim();

    let filtered = recipes.filter(recipe => {
        const matchesCategory =
            currentCategory === "الكل" ||
            recipe.category === currentCategory;

        const matchesSearch =
            recipe.title.includes(search);

        const matchesFavorites =
            !showFavorites || favorites.includes(recipe.id);

        return matchesCategory && matchesSearch && matchesFavorites;
    });

    grid.innerHTML = "";

    if (filtered.length === 0) {
        grid.innerHTML = "<p>لا توجد وصفات هنا حالياً</p>";
        return;
    }

    filtered.forEach(recipe => {
        const card = document.createElement("article");
        card.className = "recipe-card";

        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.title}">
            <h3>${recipe.title}</h3>
            <p>${recipe.category}</p>
            <button class="open-recipe" data-id="${recipe.id}">
                عرض الوصفة
            </button>
        `;

        grid.appendChild(card);
    });
}

function openRecipe(id) {
    const recipe = recipes.find(item => item.id === id);
    if (!recipe) return;

    document.getElementById("modal-img").src = recipe.image;
    document.getElementById("modal-category").textContent = recipe.category;
    document.getElementById("modal-title").textContent = recipe.title;

    document.getElementById("modal-ingredients").innerHTML =
        recipe.ingredients.map(item => `<li>${item}</li>`).join("");

    document.getElementById("modal-steps").innerHTML =
        recipe.steps.map(item => `<li>${item}</li>`).join("");

    document.getElementById("modal-fav-btn").textContent =
        favorites.includes(id) ? "إزالة من المفضلة ♥" : "أضف للمفضلة ♡";

    document.getElementById("modal-fav-btn").dataset.id = id;

    modal.classList.add("show");
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    localStorage.setItem("matbakhiFavorites", JSON.stringify(favorites));

    document.getElementById("fav-count").textContent = favorites.length;

    renderRecipes();
}

categoryBar.addEventListener("click", event => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;

    currentCategory = button.dataset.category;
    showFavorites = false;

    document.querySelectorAll("#categories-bar button").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
    document.getElementById("fav-filter-btn").classList.remove("active");

    renderRecipes();
});

grid.addEventListener("click", event => {
    const button = event.target.closest(".open-recipe");
    if (button) openRecipe(Number(button.dataset.id));
});

searchInput.addEventListener("input", renderRecipes);

document.getElementById("fav-filter-btn").addEventListener("click", () => {
    showFavorites = !showFavorites;
    currentCategory = "الكل";

    document.querySelectorAll("#categories-bar button").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.category === "الكل");
    });

    document.getElementById("fav-filter-btn").classList.toggle("active", showFavorites);
    renderRecipes();
});

document.getElementById("random-btn").addEventListener("click", () => {
    const randomRecipe = recipes[Math.floor(Math.random() * recipes.length)];
    openRecipe(randomRecipe.id);
});

document.getElementById("modal-fav-btn").addEventListener("click", event => {
    toggleFavorite(Number(event.currentTarget.dataset.id));

    const id = Number(event.currentTarget.dataset.id);
    event.currentTarget.textContent =
        favorites.includes(id) ? "إزالة من المفضلة ♥" : "أضف للمفضلة ♡";
});

document.getElementById("close-modal").addEventListener("click", () => {
    modal.classList.remove("show");
});

modal.addEventListener("click", event => {
    if (event.target === modal) {
        modal.classList.remove("show");
    }
});

document.getElementById("fav-count").textContent = favorites.length;

renderRecipes();