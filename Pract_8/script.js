const button = document.getElementById("go");

button.addEventListener("click", function() {
    const letters = document.getElementById("source-text").value.split("");
    const result = document.getElementById("result-text")

    result.innerHTML = "";

    letters.forEach(function(letter, index) {
        let element;

        if (/[a-zA-Z]/.test(letter)) {
            element = document.createElement("img");
            const prefix = /[a-z]/.test(letter) ? "small_" : "";
            element.src = `./images/${prefix}${letter}.png`;
        } else {
            element = document.createElement("span");
            element.textContent = letter;
        }

        const delay = `${index * 0.1}s`;
        element.style.setProperty("--anim-delay", delay);

        result.appendChild(element);

    });
});