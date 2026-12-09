const events = [
  { title: "Build with AI: Beginner Workshop", category: "Technology", date: "January 15, 2027", description: "Explore AI concepts and create your first small prototype." },
  { title: "Campus Hack Night", category: "Technology", date: "January 22, 2027", description: "Collaborate with peers and turn an idea into a demo." },
  { title: "Resume & Interview Clinic", category: "Career", date: "February 3, 2027", description: "Practice presenting your skills and experience." },
  { title: "Community Clean-up Drive", category: "Community", date: "February 10, 2027", description: "Join fellow students for a campus volunteering activity." },
  { title: "Careers in Emerging Tech", category: "Career", date: "February 18, 2027", description: "Learn about roles across the technology industry." }
];

const container = document.querySelector("#events");
const search = document.querySelector("#search");
const category = document.querySelector("#category");

function renderEvents() {
  const term = search.value.toLowerCase().trim();
  const selected = category.value;
  const filtered = events.filter(event =>
    (selected === "all" || event.category === selected) &&
    (event.title.toLowerCase().includes(term) || event.description.toLowerCase().includes(term))
  );
  container.innerHTML = filtered.map((event, index) => `
    <article class="card">
      <span class="tag">${event.category}</span>
      <h3>${event.title}</h3>
      <p class="date">${event.date}</p>
      <p>${event.description}</p>
      <button type="button" data-event="${index}">I'm interested</button>
    </article>`).join("");
  document.querySelector("#empty").hidden = filtered.length !== 0;
}
container.addEventListener("click", event => {
  if (event.target.matches("button[data-event]")) {
    alert("Thanks for your interest! This demo does not submit a real registration.");
  }
});
search.addEventListener("input", renderEvents);
category.addEventListener("change", renderEvents);
renderEvents();
