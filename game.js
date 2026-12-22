(function (root) {
  "use strict";

  function validate(names) {
    if (!Array.isArray(names) || names.length < 3) {
      return "Dodaj co najmniej 3 osoby.";
    }

    const seen = new Set();
    for (const name of names) {
      if (typeof name !== "string" || !name.trim()) {
        return "Uzupełnij wszystkie imiona.";
      }
      const trimmed = name.trim();
      if (trimmed.length > 20) {
        return "Imię może mieć najwyżej 20 znaków.";
      }
      const key = trimmed.toLocaleLowerCase("pl");
      if (seen.has(key)) {
        return "Każda osoba musi mieć inne imię.";
      }
      seen.add(key);
    }
    return "";
  }

  function createRound(names, words) {
    const error = validate(names);
    if (error) throw new Error(error);
    if (!Array.isArray(words) || !words.length ||
        words.some((pair) => !pair || typeof pair.word !== "string" ||
          !pair.word.trim() || !Array.isArray(pair.hints) || !pair.hints.length ||
          pair.hints.some(hint => typeof hint !== "string" || !hint.trim()))) {
      throw new Error("Dodaj hasła i podpowiedzi.");
    }

    const pair = words[Math.floor(Math.random() * words.length)];
    const hint = pair.hints[Math.floor(Math.random() * pair.hints.length)];
    const impostor = Math.floor(Math.random() * names.length);
    return names.map((name, index) => ({
      name: name.trim(),
      impostor: index === impostor,
      text: index === impostor ? hint : pair.word
    }));
  }

  function createMafiaRound(names) {
    const error = validate(names);
    if (error) throw new Error(error);
    if (names.length < 5) throw new Error("Do mafii dodaj co najmniej 5 graczy.");

    const roles = [
      ...Array(names.length >= 7 ? 2 : 1).fill("Mafia"),
      "Lekarz", "Detektyw"
    ];
    while (roles.length < names.length) roles.push("Mieszkaniec");
    for (let i = roles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [roles[i], roles[j]] = [roles[j], roles[i]];
    }
    return names.map((name, index) => ({ name: name.trim(), role: roles[index] }));
  }

  function createRebelRound(names) {
    const error = validate(names);
    if (error) throw new Error(error);
    if (names.length < 4) throw new Error("Do gry Prawda czy fałsz dodaj co najmniej 4 osoby.");
    const impostor = Math.floor(Math.random() * names.length);
    let police = Math.floor(Math.random() * (names.length - 1));
    if (police >= impostor) police++;
    return names.map((name, index) => ({
      name: name.trim(),
      role: index === impostor ? "Impostor" : index === police ? "Policjant" : "Ekipa"
    }));
  }

  function resolveRebelVote(players, suspect) {
    if (suspect === null) return { players: players.slice(), outcome: "tie" };
    const eliminated = players.find(player => player.name === suspect);
    if (!eliminated) throw new Error("Wybierz osobę, która nadal gra.");
    const remaining = players.filter(player => player !== eliminated);
    const outcome = eliminated.role === "Impostor" ? "crew" :
      eliminated.role === "Policjant" ? "police" :
      remaining.length === 2 ? "last" : "continue";
    return { players: remaining, outcome };
  }

  root.Game = { validate, createRound, createMafiaRound, createRebelRound, resolveRebelVote };
})(globalThis);
