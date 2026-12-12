document.getElementById("go").onclick = async function () {
  const text = document.getElementById("input").value;
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;
  const output = document.getElementById("output");

  output.textContent = "Translating...";

  const url = "https://api.mymemory.translated.net/get?q="
    + encodeURIComponent(text) + "&langpair=" + from + "|" + to;

  const response = await fetch(url);
  const data = await response.json();
  output.textContent = data.responseData.translatedText;
};