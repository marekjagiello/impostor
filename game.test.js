"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
require("./game.js");

test("waliduje liczbę, treść, długość i unikalność imion", () => {
  assert.notEqual(Game.validate(["Ala", "Ola"]), "");
  assert.notEqual(Game.validate(["Ala", " ", "Ola"]), "");
  assert.notEqual(Game.validate(["Ala", " ola ", "OLA"]), "");
  assert.notEqual(Game.validate(["Ala", "Ola", "a".repeat(21)]), "");
  assert.equal(Game.validate([" Ala ", "Ola", "a".repeat(20)]), "");
});

test("tworzy jednego impostora i zachowuje kolejność graczy", () => {
  const names = [" Ala ", "Ola", "Jan", "Ewa"];
  const words = [{ word: "kot", hint: "zwierzę" }, { word: "las", hint: "drzewa" }];
  for (let i = 0; i < 100; i++) {
    const round = Game.createRound(names, words);
    assert.deepEqual(round.map((player) => player.name), ["Ala", "Ola", "Jan", "Ewa"]);
    assert.equal(round.filter((player) => player.impostor).length, 1);
    const pair = words.find((item) => item.hint === round.find((player) => player.impostor).text);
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
  assert.throws(() => Game.createRound(["A", "B"], [{ word: "kot", hint: "zwierzę" }]));
  assert.throws(() => Game.createRound(["A", "B", "C"], []));
  assert.throws(() => Game.createRound(["A", "B", "C"], [{ word: "kot" }]));
});
