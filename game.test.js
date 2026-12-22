"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
require("./game.js");
require("./words.js");

test("waliduje liczbę, treść, długość i unikalność imion", () => {
  assert.notEqual(Game.validate(["Ala", "Ola"]), "");
  assert.notEqual(Game.validate(["Ala", " ", "Ola"]), "");
  assert.notEqual(Game.validate(["Ala", " ola ", "OLA"]), "");
  assert.notEqual(Game.validate(["Ala", "Ola", "a".repeat(21)]), "");
  assert.equal(Game.validate([" Ala ", "Ola", "a".repeat(20)]), "");
});

test("tworzy jednego impostora i zachowuje kolejność graczy", () => {
  const names = [" Ala ", "Ola", "Jan", "Ewa"];
  const words = [{ word: "kot", hints: ["zwierzę", "wąsy"] }, { word: "las", hints: ["drzewa", "cień"] }];
  for (let i = 0; i < 100; i++) {
    const round = Game.createRound(names, words);
    assert.deepEqual(round.map((player) => player.name), ["Ala", "Ola", "Jan", "Ewa"]);
    assert.equal(round.filter((player) => player.impostor).length, 1);
    const pair = words.find((item) => item.hints.includes(round.find((player) => player.impostor).text));
    assert.ok(pair);
    for (const player of round.filter((item) => !item.impostor)) {
      assert.equal(player.text, pair.word);
    }
    for (const player of round) {
      assert.deepEqual(Object.keys(player), ["name", "impostor", "text"]);
    }
  }
});

test("odrzuca nieprawidłowy skład i brak kompletnych par", () => {
  assert.throws(() => Game.createRound(["A", "B"], [{ word: "kot", hints: ["zwierzę"] }]));
  assert.throws(() => Game.createRound(["A", "B", "C"], [{ word: "kot", hints: [] }]));
  assert.throws(() => Game.createRound(["A", "B", "C"], []));
  assert.throws(() => Game.createRound(["A", "B", "C"], [{ word: "kot" }]));
});

test("rozdaje role mafii bez zmiany kolejności graczy", () => {
  for (const count of [5, 6, 7, 10]) {
    const names = Array.from({length: count}, (_, i) => `Gracz ${i + 1}`);
    for (let i = 0; i < 50; i++) {
      const round = Game.createMafiaRound(names);
      assert.deepEqual(round.map(player => player.name), names);
      assert.equal(round.filter(player => player.role === "Mafia").length, count >= 7 ? 2 : 1);
      assert.equal(round.filter(player => player.role === "Lekarz").length, 1);
      assert.equal(round.filter(player => player.role === "Detektyw").length, 1);
      assert.equal(round.filter(player => player.role === "Mieszkaniec").length, count - (count >= 7 ? 4 : 3));
    }
  }
  assert.throws(() => Game.createMafiaRound(["A", "B", "C", "D"]));
  assert.throws(() => Game.createMafiaRound(["A", "B", "C", "D", "A"]));
});

test("rozdaje tajnego impostora i policjanta różnym graczom", () => {
  for (let i = 0; i < 100; i++) {
    const round = Game.createRebelRound([" Ala ", "Ola", "Jan", "Ewa"]);
    assert.deepEqual(round.map(player => player.name), ["Ala", "Ola", "Jan", "Ewa"]);
    assert.equal(round.filter(player => player.role === "Impostor").length, 1);
    assert.equal(round.filter(player => player.role === "Policjant").length, 1);
    assert.equal(round.filter(player => player.role === "Ekipa").length, 2);
  }
  assert.throws(() => Game.createRebelRound(["A", "B"]));
  assert.throws(() => Game.createRebelRound(["A", "B", "A"]));
  assert.throws(() => Game.createRebelRound(["A", "B", "C"]));
});

test("głosowania trwają do wykrycia impostora, wyrzucenia policjanta lub ostatniego gracza", () => {
  const players = [
    {name: "A", role: "Impostor"}, {name: "B", role: "Policjant"},
    {name: "C", role: "Ekipa"}, {name: "D", role: "Ekipa"}, {name: "E", role: "Ekipa"}
  ];
  assert.equal(Game.resolveRebelVote(players, "A").outcome, "crew");
  assert.equal(Game.resolveRebelVote(players, "B").outcome, "police");
  assert.equal(Game.resolveRebelVote(players, null).players.length, 5);
  const first = Game.resolveRebelVote(players, "C");
  assert.equal(first.outcome, "continue");
  const second = Game.resolveRebelVote(first.players, "D");
  assert.equal(second.outcome, "continue");
  assert.equal(Game.resolveRebelVote(second.players, "E").outcome, "last");
  assert.throws(() => Game.resolveRebelVote(first.players, "C"));
});
test("każda kategoria zawiera 20 różnych haseł z podpowiedziami", () => {
  assert.ok(CATEGORIES.length > 1);
  assert.equal(new Set(CATEGORIES.map(category => category.id)).size, CATEGORIES.length);
  for (const category of CATEGORIES) {
    assert.ok(category.name);
    assert.equal(category.words.length, 20, category.name);
    assert.equal(new Set(category.words.map(pair => pair.word)).size, 20, category.name);
    for (const pair of category.words) {
      assert.ok(pair.word.trim());
      assert.equal(new Set(pair.hints).size, 3);
      for (const hint of pair.hints) {
        assert.match(hint, /^\p{L}+$/u);
        assert.notEqual(hint.toLowerCase(), pair.word);
      }
    }
    const round = Game.createRound(["A", "B", "C"], category.words);
    const word = round.find(player => !player.impostor).text;
    const hint = round.find(player => player.impostor).text;
    assert.ok(category.words.some(pair => pair.word === word && pair.hints.includes(hint)));
  }
});
