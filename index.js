const getposts = () => {
    const main =document.getElementById("content")
    fetch("https://jsonplaceholder.typicode.com/posts/")
    .then((response) => response.json())
    .then((data) => {
       data.forEach((item) => {
const div = document.createElement("div");
div.id ="post";

const h3 = document.createElement("h3")
h3.innerHTML = item.title;

const p = document.createElement("p")
p.innerHTML = item.body;
p.style.marginTop = "20px"
p.style.flex = 1;

const buttons = document.createElement("div");
buttons.id = "buttons"

const deleteB = document.createElement("button");
deleteB.id  = "delete"
deleteB.innerHTML ="Delete"

const updateButton =document.createElement("button")
updateButton.id = "update";
updateButton.innerHTML = "update"

buttons.appendChild(deleteB)
buttons.appendChild(updateButton)


div.appendChild(h3)
div.appendChild(p)
main.appendChild(div);
div.appendChild(buttons)


       })
    })
}
getposts()
