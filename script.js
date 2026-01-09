function getWeather() {
    const cityInput = document.getElementById("city");
    const result = document.getElementById("weatherResult");
    const city = cityInput.value.trim();

    if (!city) {
        result.textContent = "⚠️ Please enter a city name";
        result.style.color = "red";
        return;
    }

    
    result.style.color = "green";
    result.textContent = `🌤 Weather in ${city}: 28°C, Sunny`;
}





function addTask() {
    const input = document.getElementById("taskInput");
    const list = document.getElementById("taskList");
    const task = input.value.trim();

    if (!task) return;

    const li = document.createElement("li");
    li.textContent = task;

    // Click to remove task
    li.addEventListener("click", () => {
        li.classList.add("fade-out");
        setTimeout(() => li.remove(), 300);
    });

    list.appendChild(li);
    input.value = "";
}


// ================================
// Contact Form
// ================================
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const status = document.getElementById("formStatus");

    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        status.textContent = "✅ Message sent successfully (API integration pending)";
        status.style.color = "green";
        form.reset();
    });
});