let userInputEl = document.getElementById("userInput");
let spinnerEl = document.getElementById("spinner");
let factEl = document.getElementById("fact");

userInputEl.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        let userInputVal = userInputEl.value;

        if (userInputVal === "") {
            alert("Enter a Number");
            return;
        }
        let url = "https://apis.ccbp.in/numbers-fact?number=" + userInputVal;
        //console.log(userInputEl.value);
        let options = {
            method: "GET"
        };

        spinnerEl.classList.remove("hidden");
        factEl.textContent = "";

        fetch(url, options)
            .then(function(response) {
                return response.json();
            })
            .then(function(jsonData) {
                spinnerEl.classList.add("hidden");

                factEl.textContent = jsonData.fact;
            });
    }
});