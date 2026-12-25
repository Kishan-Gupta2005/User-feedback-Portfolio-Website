const form = document.getElementById("form");
const stars = document.getElementById("stars");
const statusText = document.getElementById("status");
const list = document.getElementById("list");
const average = document.getElementById("average");
let rating = 0;
let feedback = [];

// Load saved feedback
try {
  feedback = JSON.parse(localStorage.getItem("feedback")) || [];
} catch (e) {
  feedback = [];
}

function save() {
  try {
    localStorage.setItem("feedback", JSON.stringify(feedback));
  } catch (e) {
    statusText.textContent = "Your browser could not save this feedback.";
  }
}

// Star rating
function setRating(value) {
  rating = value;
  [...stars.children].forEach((star, i) => {
    star.classList.toggle("active", i < value);
    star.setAttribute("aria-pressed", i + 1 === value);
  });
}

for (let i = 1; i <= 5; i++) {
  const star = document.createElement("button");
  star.type = "button";
  star.textContent = "★";
  star.setAttribute("aria-label", i + " out of 5");
  star.onclick = () => setRating(i);
  stars.appendChild(star);
}

// Show feedback (textContent keeps typed HTML from running)
function show() {
  list.innerHTML = "";

  feedback.forEach((item, index) => {
    const li = document.createElement("li");
    const name = document.createElement("strong");
    const score = document.createElement("span");
    const message = document.createElement("p");
    const remove = document.createElement("button");

    name.textContent = item.name;
    score.className = "score";
    score.textContent = "★".repeat(item.rating);
    message.textContent = item.message;
    remove.textContent = "Delete";
    remove.onclick = () => {
      feedback.splice(index, 1);
      save();
      show();
    };

    li.append(name, score, message, remove);
    list.appendChild(li);
  });

  if (feedback.length === 0) {
    average.textContent = "No feedback yet";
  } else {
    const total = feedback.reduce((sum, item) => sum + item.rating, 0);
    average.textContent =
      `Average rating: ${(total / feedback.length).toFixed(1)} / 5 (${feedback.length})`;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !message) {
    statusText.textContent = "Enter your name and a message.";
  } else if (!/^\S+@\S+\.\S+$/.test(email)) {
    statusText.textContent = "Enter a valid email, like you@example.com.";
  } else if (rating === 0) {
    statusText.textContent = "Choose a star rating.";
  } else {
    feedback.unshift({ name, message, rating });
    statusText.textContent = "Feedback sent. Thank you!";
    save();
    show();
    form.reset();
    setRating(0);
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
show();
