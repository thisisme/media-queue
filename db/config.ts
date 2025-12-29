import { defineDb, defineTable, column } from "astro:db";

// The "Queue" table - handles the Quick Save & status
const MediaQueue = defineTable({
  columns: {
    id: column.number({ primaryKey: true }),
    userId: column.text(),
    title: column.text(),
    type: column.text(), // 'music' | 'book' | 'film' | 'tv'
    status: column.text({ default: "pending" }), // 'pending' | 'released'
    createdAt: column.date({ default: new Date() }),
  },
});

// Specialist Tables
const BookDetails = defineTable({
  columns: {
    mediaId: column.number({ references: () => MediaQueue.columns.id }),
    author: column.text({ optional: true }),
    isbn: column.text({ optional: true }),
    pageCount: column.number({ optional: true }),
  },
});

const FilmDetails = defineTable({
  columns: {
    mediaId: column.number({ references: () => MediaQueue.columns.id }),
    director: column.text({ optional: true }),
    runtime: column.number({ optional: true }), // in minutes
    streamingService: column.text({ optional: true }),
  },
});

const MusicDetails = defineTable({
  columns: {
    mediaId: column.number({ references: () => MediaQueue.columns.id }),
    artist: column.text({ optional: true }),
    album: column.text({ optional: true }),
    isSingle: column.boolean({ optional: true }),
  },
});

const Sources = defineTable({
  columns: {
    id: column.number({ primaryKey: true }),
    mediaId: column.number({ references: () => MediaQueue.columns.id }),
    label: column.text(), // e.g., 'Trailer', 'Amazon', 'Spotify'
    url: column.text(),

    // For Crowdsourcing
    addedBy: column.text(), // User ID
    isGlobal: column.boolean({ default: false }), // If true, other users can see/verify it
    upvotes: column.number({ default: 0 }),
  },
});

export default defineDb({
  tables: { MediaQueue, BookDetails, FilmDetails, MusicDetails, Sources },
});
