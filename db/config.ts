import { column, defineDb, defineTable } from "astro:db";

const User = defineTable({
	columns: {
		id: column.text({ primaryKey: true }), // Unique WebAuthn User ID
		email: column.text({ unique: true }),
		username: column.text({ optional: true }),
		createdAt: column.date({ default: new Date() }),
	},
});

const Passkey = defineTable({
	columns: {
		id: column.text({ primaryKey: true }), // The Credential ID from the device
		userId: column.text({ references: () => User.columns.id }),
		publicKey: column.text(),
		// New fields for managing multiple keys
		keyName: column.text({ default: "New Device" }),
		lastUsedAt: column.date({ default: new Date() }),
		counter: column.number({ default: 0 }),
	},
});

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
	tables: {
		User,
		Passkey,
		MediaQueue,
		BookDetails,
		FilmDetails,
		MusicDetails,
		Sources,
	},
});
