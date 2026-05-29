const API_BASE_URL="http://localhost:8080"


let token = localStorage.getItem("cloudstore_token")


async function registerUser() {
    const name = document.getElementById("registerName").value;
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;
    
    console.log(name, email, password)

    const response = await fetch(`${API_BASE_URL}/api/auth/register`, {

        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: name,
            email: email,
            password: password
        })
    });

    const data = await response.json();

    if (!response.ok) {
        alert("Registreringen misslyckades")
        return;
    }


    token = data.token
    localStorage.setItem("cloudstore_token", token)

    alert("Registrerad")
}




async function loginUser() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;


    console.log(email, password)
    

    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {

        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email,
            password: password
        })
    });

    const data = await response.json();

    if (!response.ok) {
        alert("Inloggningen misslyckades")
        return;
    }


    token = data.token
    localStorage.setItem("cloudstore_token", token)

    alert("Inloggad")
}

async function loadProducts() {

        const response = await fetch (`${API_BASE_URL}/api/products`) 
        const products = await response.json()    
        

        const productDiv = document.getElementById("products")
        productDiv.innerHTML= "";



        products.forEach(product => {
            const div = document.createElement("div")
            div.className = "product"

            div.innerHTML = `
                <h3>${product.title}</h3>
                <img src="${product.image}">
                <p>${product.description}</p>
                <p><strong>Pris:</strong>${product.price}</p>
                <button onclick="createOrder(${product.id})">
                    Beställ
                </button>
            `;

            productDiv.appendChild(div);            
        })
    }


    async function createOrder(productId) {

        if(!token) {
            alert("Du måste logga in först")
            return;
        }


    const response = await fetch(`${API_BASE_URL}/api/orders`, {

        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify ({
        
            items: [
                {
                    productId: productId,
                    quantity: 3
                }
            ]            
        })
    });


    if (!response.ok) {
        alert("Kunde inte skapa order")
        return;
    }
     alert("Order skapad")
    }



    async function loadOrders() {

         if(!token) {
            alert("Du måste logga in först")
            return;
        }



        const response = await fetch(`${API_BASE_URL}/api/orders`, {
            headers: {
            "Authorization": `Bearer ${token}`
            }        
        });

        const orders = await response.json()
        

        const orderDiv = document.getElementById("orders")
        orderDiv.innerHTML= "";



        orders.forEach(order => {

            const div = document.createElement("div")
            div.className = "message"

            const items = order.items
                .map(item => `${item.productTitle} x ${item.quantity}`)
                .join("<br>");


            div.innerHTML = `
                <p>Order-ID: ${order.id}</p>
                <p>Status:  ${order.status}</p>
                <p>${items}</p>
            `;

            orderDiv.appendChild(div);            
        })
    }


















