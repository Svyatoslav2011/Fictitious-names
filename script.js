let form = document.querySelector('form');
let day = document.getElementById("day")
let month = document.getElementById("month")
let year = document.getElementById("year")
let result = document.getElementById("result")

function getResult(){
    result.innerHTML = `${day.value} ${month.value} ${year.value}`;
}

form.addEventListener('change', getResult);
