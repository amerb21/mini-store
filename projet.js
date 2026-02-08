
let cart = JSON.parse(localStorage.getItem("cart")) || [];

document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", () => {
        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        cart.push({ name, price });
        localStorage.setItem("cart", JSON.stringify(cart));

        alert(name + " added to cart 🛒");
    });
});

const cartItems = document.getElementById("cartItems");
const totalSpan = document.getElementById("total");

function updateCartDisplay() {
    if (!cartItems || !totalSpan) return;

    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - ${item.price}$`;

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.style.marginLeft = "10px";
        removeBtn.addEventListener("click", () => {
            cart.splice(index, 1); 
            localStorage.setItem("cart", JSON.stringify(cart));
            updateCartDisplay();
        });

        li.appendChild(removeBtn);
        cartItems.appendChild(li);

        total += item.price;
    });

    totalSpan.textContent = total;
}


if (cartItems && totalSpan) {
    cart = JSON.parse(localStorage.getItem("cart")) || [];
    updateCartDisplay();
}
document.getElementById("nom").addEventListener("blur",function(e){
    document.getElementById("q").textContent="";
    e.target.style.background='white';
    if(e.target.value===""){
         document.getElementById("q").textContent="enter your name";
        e.target.style.background='red';
    }
    else {
        var regex=/^[A-Z]{1}[a-z]+/;
        if(!regex.test(e.target.value)){
             document.getElementById("q").textContent="enter your name in lettres and the first is capital ";
            e.target.style.background='red';
        }
    }
    document.getElementById("q").style.color='red';
    e.defaultPrevented();
});
document.getElementById("email").addEventListener("blur",function(e){
    document.getElementById("q").textContent="";
    e.target.style.background='white';
    if(e.target.value===""){
         document.getElementById("q").textContent="enter your email";
        e.target.style.background='red';
    }
    else {
        var regex=/^[a-z 0-9]+@gmail.com/;
        if(!regex.test(e.target.value)){
             document.getElementById("q").textContent="enter your email ex: (exemple1@gmail.com) ";
            e.target.style.background='red';
        }
    }
    document.getElementById("q").style.color='red';
    e.defaultPrevented();
});
document.getElementById("message").addEventListener("blur",function(e){
    document.getElementById("q").textContent="";
    e.target.style.background='white';
    if(e.target.value===""){
         document.getElementById("q").textContent="enter your email";
        e.target.style.background='red';
        document.getElementById("q").style.color='red';
    }
});