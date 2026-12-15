import { z } from "zod";

export const searchBooksArgsSchema = z.object({
    genre: z.string().optional(),
    author: z.string().optional(),
    similarTo: z.string().optional(),
})

export const bookSchema = z.object({
    title: z.string(),
    author: z.string(),
    genre: z.string(),
    description: z.string(),
})

export const bookSearchResultSchema = z.object({
  books: z.array(bookSchema),
});

export type SearchBooksArgs = z.infer<typeof searchBooksArgsSchema>;
export type BookSearchResult = z.infer<typeof bookSearchResultSchema>;
export type Book = z.infer<typeof bookSchema>;
