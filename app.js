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
  let activeMode = "impostor";
  let fivePlayers = [];
  let fiveIndex = 0;
  let fiveInterval = null;
  let fiveQuestions = [];
  const questions = [
    "Wymień trzy zwierzęta mieszkające w wodzie.",
    "Wymień trzy owoce.", "Wymień trzy rzeczy, które zabierasz na wakacje.",
    "Wymień trzy kolory.", "Wymień trzy sporty drużynowe.",
    "Wymień trzy rzeczy znajdujące się w kuchni.", "Wymień trzy państwa w Europie.",
    "Wymień trzy rodzaje pizzy.", "Wymień trzy zwierzęta domowe.",
    "Wymień trzy rzeczy, które można znaleźć w lesie.", "Wymień trzy instrumenty muzyczne.",
    "Wymień trzy zawody.", "Wymień trzy rzeczy, które są czerwone.",
    "Wymień trzy warzywa.", "Wymień trzy rzeczy, które można robić zimą.",
    "Wymień trzy środki transportu.", "Wymień trzy przedmioty w szkolnym plecaku.",
    "Wymień trzy zwierzęta, które potrafią latać.", "Wymień trzy smaki lodów.",
    "Wymień trzy rzeczy, które robisz rano.", "Wymień trzy polskie miasta.",
    "Wymień trzy rzeczy, które można znaleźć na plaży.", "Wymień trzy rodzaje napojów.",
    "Wymień trzy rzeczy, które mają koła.", "Wymień trzy części ciała.",
    "Wymień trzy rzeczy, które można kupić w piekarni.", "Wymień trzy bajkowe postacie.",
    "Wymień trzy rzeczy, które świecą.", "Wymień trzy gry lub zabawy.",
    "Wymień trzy rzeczy, które można założyć na głowę."
  ];
  const scenarios = [
    "Podczas wieczornego spaceru zaginął w parku pluszowy piesek. Następnego dnia znaleziono go na ławce w dziwnym kapeluszu. Kto go zabrał?",
    "Na wspólnym pikniku zniknął wielki tort. Na stole został tylko talerz i kilka kolorowych okruszków. Kto go schował?",
    "Ze statku kosmicznego zniknęła ostatnia pizza. W lodówce znaleziono pusty karton i karteczkę z uśmiechem. Kto ją zabrał?",
    "Ktoś zamienił mapę skarbu na przepis na naleśniki. Prawdziwa mapa leżała potem pod poduszką. Kto ją ukrył?",
    "W nocy ktoś przestawił wszystkie budziki w domu. Rano wszyscy obudzili się o zupełnie różnych porach. Kto to zrobił?",
    "Z tajnej bazy zniknął pilot do telewizora. Odnaleziono go w pudełku po ciastkach. Kto go tam włożył?",
    "Na świeżo posprzątanej podłodze pojawiły się błotniste ślady prowadzące do kanapy. Kto zostawił te ślady?",
    "Podczas imprezy muzyka nagle zmieniła się na odgłosy kaczek. Telefon do sterowania muzyką leżał za zasłoną. Kto zmienił nagranie?",
    "Wspólny plecak wypełnił się gumowymi kaczuszkami. Na dnie znaleziono paragon ze sklepu z zabawkami. Kto je tam schował?",
    "Rano na plakacie kapitana pojawiły się wielkie wąsy. Obok leżał zakręcony flamaster. Kto je narysował?",
    "Zniknęła mapa prowadząca do lunaparku. Wieczorem znaleziono ją pod doniczką. Kto ją ukrył?",
    "W ogrodzie ktoś pozamieniał tabliczki przy roślinach. Teraz przy pomidorach jest napis „truskawki”. Kto to zrobił?",
    "Przed seansem zniknęła miska popcornu. Później znaleziono ją za fotelem, przykrytą kocem. Kto ją schował?",
    "Na wycieczce ktoś zamienił drogowskaz przy ścieżce. Wszyscy trafili nad staw zamiast na polanę. Kto go przestawił?",
    "W bibliotece ulubiona książka zniknęła z półki. Znaleziono ją w koszyku na parasole. Kto ją tam odłożył?",
    "Ktoś przywiązał kolorowe balony do roweru stojącego przed domem. Na kierownicy została wstążka. Kto to zrobił?",
    "Podczas gry planszowej zniknęła kostka. Odnalazła się w kapciu pod stołem. Kto ją tam schował?",
    "W kuchni ktoś zamienił cukiernicę na pudełko z solą. Na blacie leżała mała łyżeczka. Kto podmienił pojemniki?",
    "Na plaży zniknął czerwony latawiec. Znaleziono go za wydmą, przywiązanego do koszyka. Kto go zabrał?",
    "Ktoś schował klucz do domku w ogrodzie. Znaleziono go w pustej konewce. Kto go tam włożył?"
  ];
  const scenarioHints = [
    "Podczas spaceru coś zniknęło w parku.",
    "Na pikniku zniknął tort.",
    "Na statku kosmicznym zniknęła pizza.",
    "Ktoś ukrył mapę skarbu.",
    "W nocy ktoś przestawił budziki.",
    "W tajnej bazie zniknął pilot.",
    "Ktoś zostawił błotniste ślady.",
    "Na imprezie ktoś zmienił muzykę.",
    "Ktoś schował zabawki w plecaku.",
    "Ktoś narysował wąsy na plakacie.",
    "Zniknęła mapa do lunaparku.",
    "Ktoś pozamieniał tabliczki w ogrodzie.",
    "Przed seansem zniknął popcorn.",
    "Na wycieczce ktoś przestawił drogowskaz.",
    "W bibliotece zniknęła książka.",
    "Ktoś przywiązał balony do roweru.",
    "Podczas gry zniknęła kostka.",
    "W kuchni ktoś podmienił pojemniki.",
    "Na plaży zniknął latawiec.",
    "Ktoś schował klucz do domku."
  ];
  let scenarioPool = [];
  let lastScenario = "";
  let rebelScenario = "";
  let rebelPlayers = [];
  let rebelRound = 0;

  function selectedMode() {
    return document.querySelector('input[name="mode"]:checked').value;
  }

  const themes = {
    impostor: ["Impostor", "crew.svg", "Jedno hasło.", "Jeden impostor."],
    mafia: ["Mafia", "mafia.svg", "Miasto śpi.", "Mafia działa."],
    five: ["5 sekund", "five.svg", "Trzy odpowiedzi.", "Pięć sekund!"],
    rebel: ["Prawda czy fałsz", "prawda.svg", "Wspólna historia.", "Ukryte role."]
  };

  function updateMode() {
    const mode = selectedMode();
    const [name, image, intro, punchline] = themes[mode];
    document.body.dataset.mode = mode;
    document.title = name;
    $(".brand use").setAttribute("href", `#logo-${mode}`);
    $(".brand span").textContent = name;
    $(".hero img").src = image;
    $(".hero h1").textContent = name.toUpperCase();
    $(".hero p").firstChild.textContent = intro + " ";
    $(".hero strong").textContent = punchline;
    const mafia = mode === "mafia";
    category.hidden = mode !== "impostor";
    $("#mafia-note").hidden = !mafia;
    $("#five-note").hidden = mode !== "five";
    $("#rebel-note").hidden = mode !== "rebel";
    $("#impostor-rules").hidden = mode !== "impostor";
    $("#mafia-rules").hidden = !mafia;
    $("#five-rules").hidden = mode !== "five";
    $("#rebel-rules").hidden = mode !== "rebel";
    $("#error").textContent = "";
  }
  document.querySelectorAll('input[name="mode"]').forEach(input => input.onchange = updateMode);
  updateMode();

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
    card.classList.remove("rebel-impostor");
    card.ariaExpanded = "false";
    card.ariaLabel = "Przytrzymaj, aby odkryć kartę";
  }

  function reveal() {
    const player = round[index];
    if (!player) return;
    const label = document.createElement(player.impostor ? "strong" : "span");
    label.textContent = activeMode === "mafia" || activeMode === "rebel" ? "Twoja rola" : player.impostor ? "Jesteś impostorem!" : "Twoje hasło";
    const text = document.createElement("b");
    text.textContent = activeMode === "mafia" || activeMode === "rebel" ? player.role : player.text;
    secret.replaceChildren(label);
    if (player.impostor) secret.append("Możesz powiedzieć:");
    secret.append(text);
    if (activeMode === "rebel") {
      const impostor = player.role === "Impostor";
      card.classList.toggle("rebel-impostor", impostor);
      const instruction = document.createElement("span");
      instruction.textContent = impostor ? "To ty to zrobiłeś! Zmień poszlaki i skieruj podejrzenia na innych. Nie zdradzaj swojej roli." :
        player.role === "Policjant" ? "Uspokajaj ekipę i szukaj impostora. Nie zdradzaj swojej roli." :
        "Znajdź impostora i uważaj na zmyślone poszlaki!";
      secret.append(instruction);
      const storyLabel = document.createElement("span");
      storyLabel.textContent = impostor ? "Twoja wskazówka:" : "Historia:";
      const story = document.createElement("span");
      story.className = impostor ? "rebel-hint" : "rebel-story";
      story.textContent = impostor ? scenarioHints[scenarios.indexOf(rebelScenario)] : rebelScenario;
      secret.append(storyLabel, story);
    }
    card.ariaExpanded = "true";
    card.ariaLabel = secret.innerText + ". Puść, aby zakryć.";
    next.disabled = false;
  }

  function turn() {
    hideSecret();
    if (index === round.length) {
      round = [];
      if (activeMode === "rebel") {
        rebelTalk();
        return;
      }
      const mafia = activeMode === "mafia";
      $("#end-title").textContent = mafia ? "Miasto zasypia!" : "Czas na skojarzenia!";
      $("#mafia-end").hidden = !mafia;
      $("#impostor-end").hidden = mafia;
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
    activeMode = selectedMode();
    if (activeMode === "five") {
      fivePlayers = roster;
      fiveIndex = 0;
      fiveQuestions = [];
      fiveTurn();
      return;
    } else if (activeMode === "rebel") {
      if (roster.length < 4) {
        $("#error").textContent = "Do gry Prawda czy fałsz dodaj co najmniej 4 osoby.";
        return;
      }
      round = Game.createRebelRound(roster);
      rebelPlayers = round.slice();
      rebelRound = 0;
      if (!scenarioPool.length) scenarioPool = scenarios.filter(scenario => scenario !== lastScenario);
      rebelScenario = scenarioPool.splice(Math.floor(Math.random() * scenarioPool.length), 1)[0];
      lastScenario = rebelScenario;
    } else if (activeMode === "mafia") {
      if (roster.length < 5) {
        $("#error").textContent = "Do mafii dodaj co najmniej 5 graczy.";
        return;
      }
      round = Game.createMafiaRound(roster);
    } else {
      const selected = CATEGORIES.find(item => item.id === category.value);
      if (!selected) return;
      let pool = pools.get(selected.id);
      if (!pool || !pool.length) pool = selected.words;
      round = Game.createRound(roster, pool);
      const word = round.find(player => !player.impostor).text;
      pools.set(selected.id, pool.filter(pair => pair.word !== word));
    }
    index = 0;
    turn();
  }

  function stopTimer() {
    clearInterval(fiveInterval);
    fiveInterval = null;
  }

  function fiveTurn() {
    stopTimer();
    if (!fiveQuestions.length) fiveQuestions = questions.slice();
    const questionIndex = Math.floor(Math.random() * fiveQuestions.length);
    $("#five-question").textContent = fiveQuestions.splice(questionIndex, 1)[0];
    $("#five-progress").textContent = `Kolej gracza ${fiveIndex % fivePlayers.length + 1} z ${fivePlayers.length}`;
    $("#five-name").textContent = fivePlayers[fiveIndex % fivePlayers.length];
    $("#five-timer").textContent = "5";
    $("#five-status").textContent = "Przygotuj się i uruchom czas.";
    $("#five-start").hidden = false;
    $("#five-next").hidden = true;
    show("five-game");
  }

  $("#five-start").onclick = () => {
    $("#five-start").hidden = true;
    $("#five-status").textContent = "Czas start!";
    const deadline = Date.now() + 5000;
    fiveInterval = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      $("#five-timer").textContent = remaining;
      if (!remaining) {
        stopTimer();
        $("#five-status").textContent = "Czas minął! Oceńcie odpowiedź.";
        $("#five-next").hidden = false;
        $("#five-next").focus();
      }
    }, 100);
  };
  $("#five-next").onclick = () => { fiveIndex++; fiveTurn(); };

  function rebelTalk() {
    rebelRound++;
    $("#rebel-round").textContent = `Runda ${rebelRound} · W grze: ${rebelPlayers.length}`;
    show("rebel-talk");
  }
  function rebelResult(suspect) {
    if (!rebelPlayers.length) return;
    const result = Game.resolveRebelVote(rebelPlayers, suspect);
    rebelPlayers = result.players;
    const finished = ["crew", "police", "last"].includes(result.outcome);
    const titles = {tie: "Remis!", continue: "Gra trwa!", crew: "Ekipa wygrywa!", police: "Impostor wygrywa!", last: "Impostor wygrywa!"};
    $("#rebel-result-title").textContent = titles[result.outcome];
    $("#rebel-result-text").textContent = {
      tie: "Nikt nie odpada. Porozmawiajcie jeszcze i zagłosujcie w kolejnej rundzie.",
      continue: `${suspect} odpada, ale gra trwa. Ta osoba nie bierze udziału w kolejnych rozmowach ani głosowaniach.`,
      crew: "Udało się wskazać impostora!",
      police: "Wskazaliście policjanta, dlatego wygrywa impostor.",
      last: "Poza impostorem została tylko jedna osoba. Impostor wygrywa!"
    }[result.outcome];
    $("#rebel-continue").hidden = finished;
    $("#rebel-again").hidden = !finished;
    if (finished) rebelPlayers = [];
    $("#rebel-candidates").replaceChildren();
    show("rebel-result");
  }
  $("#rebel-vote").onclick = () => {
    const candidates = $("#rebel-candidates");
    candidates.replaceChildren();
    for (const player of rebelPlayers) {
      const button = document.createElement("button");
      button.textContent = player.name;
      button.onclick = () => rebelResult(player.name);
      candidates.append(button);
    }
    show("rebel-voting");
  };
  $("#rebel-tie").onclick = () => rebelResult(null);
  $("#rebel-continue").onclick = rebelTalk;
  $("#rebel-again").onclick = start;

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
    stopTimer();
    fivePlayers = [];
    round = [];
    rebelPlayers = [];
    rebelScenario = "";
    $("#rebel-candidates").replaceChildren();
    show("setup");
  });
  $("#start").onclick = $("#again").onclick = start;
  $("#add").onclick = () => addPlayer(true);
  for (let i = 0; i < 4; i++) addPlayer(false);
})();
