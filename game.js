import { GameManager } from "./GameManager.js";

document.addEventListener("DOMContentLoaded", function () {
    let gameDiv = document.getElementById("game");
    if (gameDiv) {
        let level = document.body.dataset.level; 
        let game = new GameManager(gameDiv, level);
    }

    const locationPopup = document.getElementById("locationPopup");
    const closePopup = document.getElementById("closePopup");
    const modeButtons = document.querySelectorAll(".mode-btn");

    if (locationPopup && modeButtons.length > 0) {
        let selectedMode = "easy";

        modeButtons.forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                selectedMode = btn.dataset.mode; 
                locationPopup.classList.remove("hidden");
            });
        });

        closePopup.addEventListener("click", () => {
            locationPopup.classList.add("hidden");
        });

        document.getElementById("btnNormal").addEventListener("click", () => {
            window.location.href = selectedMode === "easy" ? "level1.html" : "level3.html";
        });

        document.getElementById("btnDesert").addEventListener("click", () => {
            window.location.href = selectedMode === "easy" ? "desertcar.html" : "desertcar1.html";
        });

        document.getElementById("btnRain").addEventListener("click", () => {
            window.location.href = selectedMode === "easy" ? "snow.html" : "snow1.html";
        });
    }
});