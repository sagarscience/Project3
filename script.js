


document.getElementById("red").addEventListener("click", () => {
    document.getElementById("red").style.backgroundColor = "red";
    document.getElementById("red").style.color = "white";

});
document.getElementById("blue").addEventListener("click", () => {
    document.getElementById("blue").style.backgroundColor = "blue";
    document.getElementById("blue").style.color = "white";

});
document.getElementById("green").addEventListener("click", () => {
    document.getElementById("green").style.backgroundColor = "green";
    document.getElementById("green").style.color = "white";
});
document.getElementById("yellow").addEventListener("click", () => {
    document.getElementById("yellow").style.backgroundColor = "yellow";
    document.getElementById("yellow").style.color = "black";
});

document.getElementById("greetButton").addEventListener("click", (event) => {
    const name = document.getElementById("name").value;
    if (name) {
        document.getElementById("header").innerHTML = "Hello, " + name;
    } else {
        document.getElementById("header").innerHTML = "Hello";
    }
    event.preventDefault();
});