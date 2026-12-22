(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const players = $("#players");
  const card = $("#card");
  const next = $("#next");
  const secret = $("#secret");
  const colors = ["#ae90ff", "#61e1c5", "#ffcb62", "#ff8aa9", "#75bdff", "#ff9869"];
  let round = [];
  let index = 0;
  const pools = new Map();
  const category = $("#category");
  const categories = $("#categories");

  function chooseCategory(item) {
    category.value = item.id;
    category.querySelector("use").setAttribute("href", `#${item.id}`);
    category.querySelector("b").textContent = item.name;
    for (const button of $("#choices").children) {
      button.setAttribute("aria-pressed", button.value === item.id);
    }
  }

  for (const item of CATEGORIES) {
    const button = $("#choice").content.firstElementChild.cloneNode(true);
    button.value = item.id;
    button.querySelector("use").setAttribute("href", `#${item.id}`);
    button.querySelector("span").textContent = item.name;
    button.onclick = () => {
      chooseCategory(item);
      categories.close();
    };
    $("#choices").append(button);
  }
  chooseCategory(CATEGORIES[0]);
  category.onclick = () => {
    categories.showModal();
    $("#choices [aria-pressed=true]").focus();
  };

  function refresh() {
    $("#count").textContent = players.childElementCount;
    $("#error").textContent = "";
    Array.from(players.children).forEach((row, i) => {
      row.style.color = colors[i % colors.length];
      row.querySelector("input").ariaLabel = `Imię gracza ${i + 1}`;
      row.querySelector(".edit").ariaLabel = `Zmień imię gracza ${i + 1}`;
      row.querySelector(".remove").ariaLabel = `Usuń gracza ${i + 1}`;
    });
  }

  function names() {
    return Array.from(players.querySelectorAll("input"), input => input.value.trim());
  }

  function addPlayer(edit) {
    const row = $("#row").content.firstElementChild.cloneNode(true);
    const input = row.querySelector("input");
    const taken = names().map(name => name.toLowerCase());
    let number = taken.length + 1;
    while (taken.includes(`gracz ${number}`)) number++;
    input.value = `Gracz ${number}`;
    input.onfocus = () => input.select();
    input.oninput = () => $("#error").textContent = "";
    input.onkeydown = event => {
      if (event.key === "Enter") {
        const following = row.nextElementSibling?.querySelector("input");
        if (following) following.focus();
        else input.blur();
      }
    };
    row.querySelector(".edit").onclick = () => input.focus();
    row.querySelector(".remove").onclick = () => {
      row.remove();
      refresh();
    };
    players.append(row);
    refresh();
    if (edit) input.focus();
  }

  function show(id) {
    for (const section of document.querySelectorAll(".panel")) section.hidden = section.id !== id;
    window.scrollTo(0, 0);
    $(`#${id} h2`).focus({preventScroll:true});
  }

  function hideSecret() {
    secret.replaceChildren();
    card.ariaExpanded = "false";
    card.ariaLabel = "Przytrzymaj, aby odkryć kartę";
  }

  function reveal() {
    const player = round[index];
    if (!player) return;
    const label = document.createElement(player.impostor ? "strong" : "span");
    label.textContent = player.impostor ? "Jesteś impostorem!" : "Twoje hasło";
    const text = document.createElement("b");
    text.textContent = player.text;
    secret.replaceChildren(label);
    if (player.impostor) secret.append("Możesz powiedzieć:");
    secret.append(text);
    card.ariaExpanded = "true";
    card.ariaLabel = secret.innerText + ". Puść, aby zakryć.";
    next.disabled = false;
  }

  function turn() {
    hideSecret();
    if (index === round.length) {
      round = [];
      show("end");
      return;
    }
    $("#progress").textContent = `Gracz ${index + 1} z ${round.length}`;
    $("#name").textContent = round[index].name;
    next.disabled = true;
    next.textContent = index + 1 === round.length ? "Zakończ rozdawanie" : "Następny gracz";
    show("deal");
  }

  function start() {
    const roster = names();
    const error = Game.validate(roster);
    $("#error").textContent = error;
    if (error) return;
    const selected = CATEGORIES.find(item => item.id === category.value);
    if (!selected) return;
    let pool = pools.get(selected.id);
    if (!pool || !pool.length) pool = selected.words;
    round = Game.createRound(roster, pool);
    const word = round.find(player => !player.impostor).text;
    pools.set(selected.id, pool.filter(pair => pair.word !== word));
    index = 0;
    turn();
  }

  card.onpointerdown = event => {
    if (event.button !== 0 || !event.isPrimary) return;
    card.setPointerCapture(event.pointerId);
    reveal();
  };
  card.onpointerup = hideSecret;
  card.onpointercancel = hideSecret;
  card.onlostpointercapture = hideSecret;
  card.onkeydown = event => {
    if (event.key !== " " && event.key !== "Enter") return;
    event.preventDefault();
    if (!event.repeat) reveal();
  };
  card.onkeyup = event => {
    if (event.key !== " " && event.key !== "Enter") return;
    event.preventDefault();
    hideSecret();
  };
  card.onblur = hideSecret;
  next.onclick = () => {
    index++;
    turn();
  };
  document.onvisibilitychange = () => { if (document.hidden) hideSecret(); };
  window.onpagehide = hideSecret;
  $("#help").onclick = () => {
    hideSecret();
    $("#rules").closest("dialog").showModal();
  };
  document.querySelectorAll(".reset").forEach(button => button.onclick = () => {
    hideSecret();
    round = [];
    show("setup");
  });
  $("#start").onclick = $("#again").onclick = start;
  $("#add").onclick = () => addPlayer(true);
  for (let i = 0; i < 4; i++) addPlayer(false);
})();
