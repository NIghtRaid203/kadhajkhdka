const div = document.querySelector('.render_dog')
const button = document.querySelector('.get_dog')
const divten = document.querySelector('.render_10_dogs')
const buttonten = document.querySelector('.get_10_dogs')


const getdog = () => {
    fetch('https://ron-swanson-quotes.herokuapp.com/v2/quotes')
        .then(res => res.json())
        .then(data => {
            div.innerHTML = `<h3>"${data[0]}"</h3>`;
        });
};


const gettendogs = () => {
    fetch (' https://api.thedogapi.com/v1/images/search?limit=2')
    .then(response => response.json())
    .then(data => {
        console.log(data);
        renderCats(data);
    });
};

const render = (dogs) => {
    div.innerHTML = "";
    dogs.forEach((el) => {
        const img = document.createElement("img")
        img.src = el.url;
        img.style.width = "100%";
        img.style.height = "200px";
        img.style.marginTop = "20px";
        div.append(img);
    });
};


const renderCats = (dogs) => {
    div.innerHTML = "";
    dogs.forEach((el) => {
        const img = document.createElement("img")
        img.src = el.url;
        img.style.width = "20%";
        img.style.height = "200px";
        img.style.marginTop = "20px";
        div.appendChild(img);
    });
};

button.addEventListener ('click', getdog)
buttonten.addEventListener ('click', gettendogs)