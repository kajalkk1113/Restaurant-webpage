const ADMIN_USER = "KAJAL";
const ADMIN_PASS = "3746";

let foods = JSON.parse(localStorage.getItem("foods")) || [
    {name: "Pizza", img: "https://www.foodandwine.com/thmb/iJw7N_NfcPpd-EB8rpYbzrkSFIM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/tomato-mozzarella-pizza-FT-RECIPE0725-e7244e979c504188a049623668c15b2e.jpg",price: 200},
    {name: "Burger", img: "https://i0.wp.com/www.chitrasfoodbook.com/wp-content/uploads/2015/01/burger-recipe.jpg?w=1200&ssl=1",price: 150},
    {name: "Pasta", img: "https://www.yummytummyaarthi.com/wp-content/uploads/2022/11/red-sauce-pasta-1.jpg",price: 180},
    {name: "Coffee", img: "https://media.istockphoto.com/id/2168005130/photo/heart-shaped-latte-art-in-a-white-cup-with-coffee-beans-isolated-on-wooden-table-side-view-of.jpg?s=612x612&w=0&k=20&c=hQmWzRmUpVsrEVD97Dwy7jxk6FmRJhKbA2VNh_D5V9s=",price: 100},
    {name: "Sandwich", img: "https://static.toiimg.com/thumb/54714340.cms?imgsize=458099&width=800&height=800",price: 120},
    {name: "Fries", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIUzERgVNoFDB8gpKrOOxmu50m-gAy1Ph-_A&s",price: 90}
];

function saveFoods() {
    localStorage.setItem("foods", JSON.stringify(foods));
}

showLogin();

function showLogin() {
    document.body.innerHTML = "";

    let form = document.createElement("form");
    document.body.appendChild(form);

    let title = document.createElement("h2");
    title.textContent = "Sign Up for order";
    form.appendChild(title);

    let Username = document.createElement("input");
    Username.placeholder = "Enter username";
    form.appendChild(Username);

    let password = document.createElement("input");
    password.type = "password";
    password.placeholder = "Enter password";
    form.appendChild(password);

    let btn = document.createElement("button");
    btn.textContent = "Login";
    form.appendChild(btn);

    btn.onclick = function (e) {
        e.preventDefault();

        if (Username.value.trim() === "" || password.value.trim() === "") {
            alert("Fill all fields");
            return;
        }

        let isAdmin = false;

        if (Username.value === ADMIN_USER && password.value === ADMIN_PASS) {
            isAdmin = true;
        }

        showMenu(Username.value, isAdmin);
    };
}

function showMenu(name, isAdmin = false) {
    document.body.innerHTML = "";

    let heading = document.createElement("h1");
    heading.textContent = "🍽️ Welcome " + name;
    document.body.appendChild(heading);

    if (isAdmin) {
        let addBtn = document.createElement("button");
        addBtn.textContent = "➕ Add Item";
        addBtn.onclick = () => showAddItemPage(isAdmin);
        document.body.appendChild(addBtn);
    }

    let search = document.createElement("input");
    search.placeholder = " Search food...";
    search.style.padding = "10px";
    search.style.display = "block";
    search.style.margin = "20px auto";
    document.body.appendChild(search);

    let grid = document.createElement("div");
    grid.className = "food-grid";
    document.body.appendChild(grid);

    function displayFoods(foodList) {
        grid.innerHTML = "";

        foodList.forEach(food => {
            let card = document.createElement("div");
            card.className = "food-card";

            let img = document.createElement("img");
            img.src = food.img;

            let title = document.createElement("h3");
            title.textContent = food.name;

            card.appendChild(img);
            card.appendChild(title);


            card.onclick = function () {
                showDetails(food);
            };

            grid.appendChild(card);
        });
    }

    displayFoods(foods);

    search.oninput = function () {
        let value = search.value.toLowerCase();

        let filtered = foods.filter(food =>
            food.name.toLowerCase().includes(value)
        );

        if (filtered.length === 0) {
            grid.innerHTML = "<p>No food found 😢</p>";
        } else {
            displayFoods(filtered);
        }
    };
}

function showAddItemPage(isAdmin) {
    document.body.innerHTML = "";

    let box = document.createElement("div");

    let nameInput = document.createElement("input");
    nameInput.placeholder = "Food Name";
    nameInput.style.display="block"

    let imgInput = document.createElement("input");
    imgInput.placeholder = "Image URL";
    imgInput.style.display="block"

    let priceInput = document.createElement("input");
    priceInput.placeholder = "Full Price";
    priceInput.type = "number";
    priceInput.style.display="block"

    let addBtn = document.createElement("button");
    addBtn.textContent = "Add Item";
    addBtn.style.display="block"

    addBtn.onclick = function () {
        let name = nameInput.value;
        let img = imgInput.value;
        let price = Number(priceInput.value);

        if (!name || !img || !price) {
            alert("Fill all fields");
            return;
        }

        foods.push({name, img, price});
        saveFoods();

        alert("✅ Item Added");
        showMenu("Admin", true);
    };

    let back = document.createElement("button");
    back.textContent = "⬅ Back";
    back.onclick = () => showMenu("Admin", true);

    box.append(nameInput, imgInput, priceInput, addBtn, back);
    document.body.appendChild(box);
}

function showDetails(food) {
    document.body.innerHTML = "";

    let box = document.createElement("div");
    box.className = "details-box";

    let title = document.createElement("h1");
    title.textContent = food.name;

    let img = document.createElement("img");
    img.src = food.img;

    let full = document.createElement("p");
    full.textContent = "Full Price: ₹" + food.price;

    let half = document.createElement("p");
    half.textContent = "Half Price: ₹" + (food.price / 2);

    full.onclick = () => showPayment(food.price);
    half.onclick = () => showPayment(food.price / 2);

    let back = document.createElement("button");
    back.textContent = "⬅ Back to Menu";
    back.onclick = () => showMenu("User");

    box.append(title, img, full, half, back);
    document.body.appendChild(box);
}

function showPayment(amount) {
    document.body.innerHTML = "";

    let box = document.createElement("div");

    let title = document.createElement("h1");
    title.textContent = "Payment";

    let info = document.createElement("p");
    info.textContent = "Total Amount: ₹" + amount;

    let input = document.createElement("input");
    input.placeholder = "Enter amount";

    let payBtn = document.createElement("button");
    payBtn.textContent = "Pay";

    let msg = document.createElement("p");
    let extraDiv = document.createElement("div");

    let keepChangeBtn = document.createElement("button");
    keepChangeBtn.textContent = "Keep Change";

    let addItemsBtn = document.createElement("button");
    addItemsBtn.textContent = "Add More Items";

    payBtn.onclick = function () {
        let paid = Number(input.value);

        msg.textContent = "";
        extraDiv.innerHTML = "";

        if (paid < amount) {
            msg.textContent = "❌ Please add more money";
        } else if (paid > amount) {
            let change = paid - amount;

            msg.textContent = "💰 Change ₹" + change;

            extraDiv.append(keepChangeBtn, addItemsBtn);

            keepChangeBtn.onclick = () => {
                msg.textContent = "✅ Order Confirmed";
                extraDiv.innerHTML = "";
            };

            addItemsBtn.onclick = () => showMenu("User");
        } else {
            msg.textContent = "✅ Order Confirmed";
        }
    };

    let back = document.createElement("button");
    back.textContent = "⬅ Back";
    back.onclick = () => showMenu("User");

    box.append(title, info, input, payBtn, msg, extraDiv, back);
    document.body.appendChild(box);
}

