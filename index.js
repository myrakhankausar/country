const cards = document.querySelector(".cards");
const darkMode = document.querySelector(".dark");
const lightMode = document.querySelector(".light");
const select = document.querySelector("select");

select.addEventListener("change", async function () {
  const promise = await fetch("./data.json");
  const data = await promise.json();
  cards.innerHTML = "";
  const value = select.value;
  const filtered = data.filter((data) =>
    data.region.toLowerCase().includes(value),
  );
  if (filtered.length > 0) {
    for (let i = 0; i < filtered.length; i++) {
      const div = document.createElement("div");
      div.innerHTML = `<div
      style="
        background-color: white;
        width: 100%;
        height: 400px;
        display: flex;
        flex-direction: column;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        border-radius: 5px;
        overflow: hidden;
      "
    >
      <img src="${filtered[i].flag}" alt="${filtered[i].name}"
        style="width: 100%; height: 160px; object-fit: cover"
      />
      <div style="padding: 15px">
        <h3 style="margin-bottom: 10px">${filtered[i].name}</h3>
        <p><strong>Population:</strong> ${filtered[i].population}</p>
        <p><strong>Region:</strong> ${filtered[i].region}</p>
        <p><strong>Capital:</strong> ${filtered[i].capital}</p>
      </div>
    </div>
`;
      cards.appendChild(div);
    }
  }
});

darkMode.addEventListener("click", function () {
  darkMode.classList.toggle("hidden");
  lightMode.classList.toggle("active");

  document.body.style.backgroundColor = "black";
  document.body.style.color = "black";
  document.top.classList.toggle("good");
});
lightMode.addEventListener("click", function () {
  darkMode.classList.toggle("hidden");
  lightMode.classList.toggle("active");
  document.body.style.backgroundColor = "white";
  document.body.style.color = "black";
});
