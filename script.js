const factUrl = "https://catfact.ninja/fact";
const imgUrl = "https://cataas.com/cat"; // direct image

const factEl = document.getElementById("catFact");
const imgEl = document.getElementById("catImage");
const btn = document.getElementById("loadCat");

if (btn) {
  btn.addEventListener("click", getCatData);
}

async function getCatData() {
  try {
    const factRes = await fetch(factUrl);
    const factData = await factRes.json();

    factEl.textContent = factData.fact;

    imgEl.src = imgUrl + "?t=" + new Date().getTime();
  } catch (error) {
    factEl.textContent = "😿 Oops! Could not fetch cat data. Try again!";
    imgEl.removeAttribute("src");
    console.error("Error fetching cat data:", error);
  }
}
