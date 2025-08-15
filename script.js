window.addEventListener("load", () => {
  const potions = [
    { name: "Potion of Strength 💪", price: 40 },
    { name: "Elixir of Wisdom 🧠", price: 60 },
    { name: "Potion of Speed ⚡", price: 30 },
    { name: "Healing Brew ❤️‍🩹", price: 25 },
    { name: "Invisibility Potion 🪄", price: 50 },
    { name: "Love Elixir ❤️", price: 35 },
    { name: "Flying Brew 🪽", price: 55 },
    { name: "Mana Potion 🔮", price: 20 },
    { name: "Fire Resistance Tonic 🔥", price: 45 },
    { name: "Luck Elixir 🍀", price: 40 }
  ];

  const potionList = document.getElementById("potion-list");
  const cartList = document.getElementById("cart-list");
  const totalElement = document.getElementById("total");
  const checkoutButton = document.getElementById("checkout");

  let cart = [];
  let total = 0;

  potions.forEach((potion) => {
    const li = document.createElement("li");

    const namePrice = document.createElement("span");
    namePrice.textContent =`${potion.name} - $${potion.price}`; // backtick 

    const btn = document.createElement("button");
    btn.textContent = "Add";
    btn.addEventListener("click", () => {
      cart.push(potion);
      total += potion.price;
      updateCart();
    });

    li.appendChild(namePrice);
    li.appendChild(btn);
    potionList.appendChild(li);
  });

  function updateCart() {
    cartList.innerHTML = "";
    cart.forEach((item, idx) => {
      const li = document.createElement("li");
      const namePrice = document.createElement("span");
      namePrice.textContent =`${item.name} - $${item.price}`;

      const removeBtn = document.createElement("button");
      removeBtn.textContent = "Remove";
      removeBtn.addEventListener("click", () => {
        total -= item.price;
        cart.splice(idx, 1);
        updateCart();
      });

      li.appendChild(namePrice);
      li.appendChild(removeBtn);
      cartList.appendChild(li);
    });
    totalElement.textContent =` Total: $${total}`;
  }

  checkoutButton.addEventListener("click", () => {
    if (cart.length === 0) {
      alert(`Your cart is empty!`);
    } else {
      alert(`Thank you for your purchase! Total: $${total}`);
      cart = [];
      total = 0;
      updateCart();
    }
  });
});
function saveUserInfo() {
  const name = document.getElementById('name').value;
  const age = document.getElementById('age').value;
  const element = document.getElementById('element').value;

  if (name && age && element) {
    alert(`Hello ${name}! You are ${age} years old and your favorite element is ${element}.`);
    document.getElementById('user-info').style.display = 'none';
  } else {
    alert("Please fill out all fields.");
  }
}