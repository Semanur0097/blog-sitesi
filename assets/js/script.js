document.addEventListener("DOMContentLoaded", () => {
    const bigCardTitle = document.querySelector(".big-card .card-title");
    const bigCardBody = document.querySelector(".big-card .card-body");

    const smallCards = document.querySelectorAll(".small-card");

    async function getPosts() {
        try {
            const res = await fetch("https://jsonplaceholder.typicode.com/posts");
            const data = await res.json();

            
            bigCardTitle.textContent = data[0].title;
            bigCardBody.textContent = data[0].body;

            
            smallCards.forEach((card, index) => {
                const title = card.querySelector(".card-title");
                const body = card.querySelector(".card-body");

                title.textContent = data[index + 1].title;
                body.textContent = data[index + 1].body;
            });

        } catch (error) {
            console.log("HATA:", error);
        }
    }

    getPosts();
});




