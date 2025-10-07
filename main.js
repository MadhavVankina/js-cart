const data = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    name: "Watch",
    description:
      "Do cillum commodo occaecat proident nulla pariatur ut enim veniam aliqua laborum. Do cillum commodo occaecat proident nulla pariatur ut enim veniam aliqua laborum.",
    price: 100,
  },
  {
    id: 2,
    image:
      "https://plus.unsplash.com/premium_photo-1673356302031-86c27e061153?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    name: "Shirt",
    description:
      "Do cillum commodo occaecat proident nulla pariatur ut enim veniam aliqua laborum. Do cillum commodo occaecat proident nulla pariatur ut enim veniam aliqua laborum.",
    price: 50,
  },
  {
    id: 3,
    image:
      "https://plus.unsplash.com/premium_photo-1674828601362-afb73c907ebe?q=80&w=753&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    name: "Pants",
    description:
      "Do cillum commodo occaecat proident nulla pariatur ut enim veniam aliqua laborum. Do cillum commodo occaecat proident nulla pariatur ut enim veniam aliqua laborum.",
    price: 60,
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    name: "Hat",
    description:
      "Do cillum commodo occaecat proident nulla pariatur ut enim veniam aliqua laborum.Do cillum commodo occaecat proident nulla pariatur ut enim veniam aliqua laborum.",
    price: 20,
  },
];

let shop = document.getElementById("shop");

const cart = {};

const generateShop = () => {
  shop.innerHTML = data
    .map(
      (p) => `
         <div id="product-id-${p.id}" class="product-card">
            <img width="100%" height="200px"
                src=${p.image}
                alt="This is a image" />
            <div class="content-container">
                <div class="title-container">
                    <p>${p.name}</p>
                    <div class="price">
                        $ <span> ${p.price}</span>
                    </div>
                </div>
                <p>${p.description}</p>
            </div>
            <div class="buttons">
                <button onclick="decreament(${p.id})" class="btn">-</button>
                <div id="${p.id}">0</div>
                <button onclick="increament(${p.id})" class="btn">+</button>
            </div>
        </div>
        `
    )
    .join("");
};

generateShop();

const increament = (id) => {
  if (cart[id]) {
    cart[id] = parseInt(cart[id]) + 1;
  } else {
    cart[id] = 1;
  }

  let element = document.getElementById(id);
  element.innerHTML = cart[id];
};

const decreament = (id) => {
  if (parseInt(cart[id]) && parseInt(cart[id]) > 0) {
    cart[id] = parseInt(cart[id]) - 1;
  } else {
    cart[id] = 0;
  }

  const element = document.getElementById(id);
  element.innerHTML = cart[id];
};
