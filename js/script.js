console.log("Welcome to Web Development Showcase!");

const topButton = document.querySelector(".top-button");

topButton.addEventListener("click", function (event) {
    event.preventDefault();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});