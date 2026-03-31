let form = document.querySelector("#wrapper");
let input = document.querySelector("#verse-input");
let loadingSpinner = document.querySelector("#loading-spinner");
let resultContainer = document.querySelector("#result-container");

const getVerse = async (reference) => {
  try {
    let response = await fetch(
      `https://bible-api.com/${encodeURIComponent(reference)}`
    );
    if (!response.ok) {
      throw new Error();
    }
    let data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
  }
};

const showVerse = (data) => {
  resultContainer.innerHTML = `
    <h2>${data.reference}</h2>
    <p>${data.text}</>`;
};

const displayError = (message) => {
  resultContainer.HTML = `<p style = "color:red;">${message}</p`;
};

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  let verse = input.value.trim();

  if (!verse) {
    displayError("kindly provide a reference");
    return;
  }

  loadingSpinner.style.display = "block";
  resultContainer.innerHTML = "";

  try {
    let data = await getVerse(verse);
    if (data) {
      showVerse(data);
    } else {
      displayError("Verse not found Go and learn well.");
    }
  } catch (error) {
    displayError("Something went wrong, try again later");
  } finally {
    loadingSpinner.style.display = "none";
    input.value = "";
  }
});