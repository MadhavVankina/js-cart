const productData = {};
const cartContainer = document.getElementById("cart-list");

const generateCards = () => {
  cartContainer.innerHTML = Object.keys(productData)
    .map(
      (pId) => `
     <div class="card">
        <image height=200 src=${productData[pId].image} alt=${
        productData[pId].title
      } />
        <h3>
            ${productData[pId].title}
        </h3>
        <p>
            ${productData[pId].description}
        </p>
        <h4>
            ${productData[pId].price * productData[pId].quantity}
        </h4>
    </div>
  `
    )
    .join("");
};

const generateTotalPrice = (price) => {
  const totalPrice = document.getElementById("total-price");

  totalPrice.innerHTML = `Total price: ${price}`;
};

const fetchCart = () => {
  fetch("https://fakestoreap.com/carts/2")
    .then((response) => response.json())
    .then((res) => console.log(res))
    .catch((err) => console.log("Error Message : " + err.message));
};

fetchCart();

const fetchCartDetails = async () => {
  const response = await fetch("https://fakestoreapi.com/carts/2");
  const cart = await response.json();

  cart.products.forEach((p) => {
    productData[p.productId] = { quantity: p.quantity };
  });

  const allResponse = await Promise.all(
    Object.keys(productData).map((id) =>
      fetch(`https://fakestoreapi.com/products/${id}`)
    )
  );

  const allResults = await Promise.all(allResponse.map((res) => res.json()));

  let total = 0;

  allResults.forEach((product) => {
    const { id } = product;
    productData[id] = { ...productData[id], ...product };
    total += productData[id].quantity * productData[id].price;
  });

  generateCards();
  generateTotalPrice(total);
};

fetchCartDetails();
