import assert from "assert";
import { validateSearchBooksArgs, searchBooks } from "./search-books.js";

const inputValidScenario = {genre: "romance"};

const actual = validateSearchBooksArgs(inputValidScenario);

assert.deepStrictEqual(actual, inputValidScenario);

const inputInvalidScenario = {genre: "", author: "", similarTo: ""};

assert.throws(() => validateSearchBooksArgs(inputInvalidScenario), {
    message: "Informe pelo menos um filtro para buscar livros"
});

const inputInvalidScenarioWrongType = {genre: 3};


assert.throws(() => validateSearchBooksArgs(inputInvalidScenarioWrongType));

const search = searchBooks({ genre: "Suspense", author: "Stephen King" });
assert.deepStrictEqual(
  search.books.map((book) => book.title),
  ["O Iluminado"],
);


const similarSearch = searchBooks({ similarTo: "O Iluminado" });

assert.deepStrictEqual(
  similarSearch.books.map((book) => book.title),
  ["Perfume: A História de um Assassino"],
);