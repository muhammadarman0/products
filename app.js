function contruction(image, title, desc, price, stock, likes, reviews) {
    this.image = image;
    this.title = title;
    this.price = price;
    this.desc = desc;
    this.stock = stock;
    this.likes = likes;
    this.reviews = reviews;

}

let plan1 = new contruction(
    "https://www.01net.com/app/uploads/2025/09/Apple-iPhone-17-Pro-2.jpg",
    "IPhone 17 Pro Max",
    "This is the newly launched iphone 17 pro max in orange color.",
    600000,
    1290,
    19202,
    [
        {
            name: "Ebad",
            rate: 4.4,
            comment: "Very nice product"
        },
        {
            name: "Ahmed",
            rate: 2.3,
            comment: "I don,t lke this product"
        },
        {
            name: "Samad",
            rate: 3.5,
            comment: "Better product"
        }
    ]
)

let plan2 = new contruction(
    "https://www.01net.com/app/uploads/2025/09/Apple-iPhone-17-Pro-2.jpg",
    "iPhone 17 pro max 2",
    34000,
    1230,
    1500,
    [
        {
            name: "Arman",
            rate: 0.5,
            comment: "I don,t Love this phone"
        }, {
            name: "Areeb",
            rate: 3.5,
            comment: "Better"
        },
        {
            name: "Asad",
            rate: 4.4,
            comment: "Nice for me"
        }
    ]
)
let consted = [plan1, plan2];
document.getElementById("prod-grid").innerHTML = ` <div class="prod-card">
            <div class="bg-image">
                <!-- bg image -->
            </div>
            <h3>${plan2.title}</h3>
            <p class="desc">${plan2.desc}</p>
            <p>PKR ${plan2.price}</p>
            <div class="likes-reviews-container">
                <p>likes: ${plan1.likes}</p>
                <p>reviews: ${plan1.reviews.length}</p>
            </div>
        </div>`;

// document.getElementById("prod-grid").innerHTML = ` <div class="prod-card">
//             <div class="bg-image">
//                 <!-- bg image -->
//             </div>
//             <h3>${plan2.title}</h3>
//             <p class="desc">${plan2.desc}</p>
//             <p>PKR ${plan2.price}</p>
//             <div class="likes-reviews-container">
//                 <p>likes: ${plan2.likes}</p>
//                 <p>reviews: ${plan2.reviews.length}</p>
//             </div>
//         </div>`;

