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

  root.Game = { validate, createRound };
})(globalThis);
