import { searchBooksArgsSchema, type Book, type BookSearchResult } from "../schemas/search-books.js";
import { z } from "zod";
import {type FunctionDeclaration } from "@google/genai";


export function validateSearchBooksArgs(args: unknown) {
    const result = searchBooksArgsSchema.parse(args);

    const hasAtLeastOneFilter = Boolean(
        result.genre?.trim() || result.author?.trim() || result.similarTo?.trim()
    );

    if (!hasAtLeastOneFilter) {
        throw new Error("Informe pelo menos um filtro para buscar livros");
    }

    return result;

}

export const searchBooksFunctionDeclaration: FunctionDeclaration = {
    name: "searchBooks",
    description: "Busca livros com base em filtros fornecidos pelo usuário.",
    parametersJsonSchema: z.toJSONSchema(searchBooksArgsSchema),
}

export function searchBooks(args: unknown): BookSearchResult {
    const validatedArgs = validateSearchBooksArgs(args);

    const referenceTitle = validatedArgs.similarTo?.toLowerCase().trim();

    const referenceBook = referenceTitle
        ? mockBooks.find(
            (book) => book.title.trim().toLowerCase() === referenceTitle,
        )
        : undefined;


    if(validatedArgs.similarTo && !referenceBook) {
        return { books: []}
    }

    const filteredBooks = mockBooks.filter(book => {

        if(referenceBook && (book.title === referenceBook.title 
            || book.genre !== referenceBook?.genre)) {
            return false;
        }

        if (validatedArgs.genre && book.genre !== validatedArgs.genre) {
            return false;
        }

        if (validatedArgs.author && book.author !== validatedArgs.author) {
            return false;
        }

        return true;
    });

    return { books: filteredBooks };
}

const mockBooks: Book[] = [
    {
        title: "O Iluminado",
        author: "Stephen King",
        genre: "Suspense",
        description: "Um escritor e sua família se mudam para um hotel isolado, onde forças sobrenaturais começam a afetar sua sanidade."
    }, {
        title: "Morro dos Ventos Uivantes",
        author: "Emily Brontë",
        genre: "Romance",
        description: "A história de Catherine e Heathcliff, dois jovens que cresceram juntos no norte da Inglaterra."
    },
    {
        title: "Harry Potter",
        author: "J.K. Rowling",
        genre: "Fantasia",
        description: "Um jovem bruxo que descobre sua verdadeira identidade e embarca em uma jornada para enfrentar um poderoso bruxo das trevas."
    },
    {
        title: "Perfume: A História de um Assassino",
        author: "Patrick Süskind",
        genre: "Suspense",
        description: "A história de um homem obcecado por criar o perfume perfeito, que o leva a cometer assassinatos."
    },
    {
    title: "1984",
    author: "George Orwell",
    genre: "Distopia",
    description: "Em uma sociedade controlada por um governo totalitário, Winston Smith questiona o sistema e desafia a vigilância constante do Grande Irmão."
},
{
    title: "A Odisseia",
    author: "Homero",
    genre: "Mitologia",
    description: "O herói Odisseu enfrenta criaturas mitológicas e desafios divinos durante sua longa jornada de retorno para casa após a Guerra de Troia."
},
{
    title: "Orgulho e Preconceito",
    author: "Jane Austen",
    genre: "Romance",
    description: "Elizabeth Bennet enfrenta as convenções sociais e seus próprios preconceitos ao conhecer o reservado Sr. Darcy."
},
{
    title: "Frankenstein",
    author: "Mary Shelley",
    genre: "Terror",
    description: "Um cientista cria uma criatura a partir de restos humanos e precisa lidar com as consequências de sua ambição."
},
{
    title: "Duna",
    author: "Frank Herbert",
    genre: "Ficção Científica",
    description: "Em um planeta desértico, Paul Atreides se envolve em conflitos políticos, religiosos e familiares pelo controle de um recurso valioso."
},
{
    title: "O Mundo de Sofia",
    author: "Jostein Gaarder",
    genre: "Filosofia",
    description: "Uma adolescente recebe cartas misteriosas que a conduzem por uma jornada pela história da filosofia."
},
{
    title: "O Conde de Monte Cristo",
    author: "Alexandre Dumas",
    genre: "Aventura",
    description: "Após ser injustamente aprisionado, Edmond Dantès consegue escapar e elabora um plano de vingança contra aqueles que o traíram."
},
{
    title: "O Diário de Anne Frank",
    author: "Anne Frank",
    genre: "Autobiografia",
    description: "O relato de uma jovem judia que viveu escondida com sua família durante a ocupação nazista nos Países Baixos."
},
{
    title: "Assassinato no Expresso do Oriente",
    author: "Agatha Christie",
    genre: "Suspense",
    description: "O detetive Hercule Poirot investiga um assassinato cometido dentro de um luxuoso trem interrompido por uma nevasca."
},
{
    title: "A Menina que Roubava Livros",
    author: "Markus Zusak",
    genre: "Ficção Histórica",
    description: "Durante a Segunda Guerra Mundial, uma jovem encontra conforto nos livros enquanto enfrenta as dificuldades da vida na Alemanha nazista."
},
{
    title: "It: A Coisa",
    author: "Stephen King",
    genre: "Suspense",
    description: "Um grupo de amigos enfrenta uma entidade sobrenatural que assume a forma de seus maiores medos e aterroriza a cidade de Derry."
},
{
    title: "Misery: Louca Obsessão",
    author: "Stephen King",
    genre: "Suspense",
    description: "Após sofrer um acidente de carro, um escritor é resgatado por uma fã obsessiva que o mantém em cativeiro e exige que ele reescreva sua obra."
},
{
    title: "O Cemitério",
    author: "Stephen King",
    genre: "Suspense",
    description: "Uma família se muda para uma casa próxima a um misterioso cemitério, onde os mortos podem retornar à vida com consequências aterrorizantes."
},

]
