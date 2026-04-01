function translateText() {

let text = document.getElementById("text").value;
let dest = document.getElementById("language").value;

fetch("/translate", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({ text: text, dest: dest })
})

.then(response => response.json())
.then(data => {
document.getElementById("output").value = data.translated;
});

}
