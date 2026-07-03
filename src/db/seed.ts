import { config } from "dotenv";
import { and, eq, isNull } from "drizzle-orm";
import { getDb } from ".";
import { posts as postTable, users as userTable } from "./schema";

config({ path: [".env.local", ".env"] });

const DEV_LOGIN_EMAIL = "admin@example.com";

const now = new Date();
const database = getDb(process.env.DATABASE_URL);

const [adminUser] = await database
	.insert(userTable)
	.values({
		name: "admin",
		email: DEV_LOGIN_EMAIL,
		emailVerified: true,
		image: null,
		createdAt: now,
		updatedAt: now,
	})
	.onConflictDoUpdate({
		target: userTable.email,
		set: {
			name: "admin",
			emailVerified: true,
			image: null,
			updatedAt: now,
		},
	})
	.returning({ id: userTable.id });

const [existingPost] = await database
	.select({ id: postTable.id })
	.from(postTable)
	.where(
		and(
			eq(postTable.authorId, adminUser.id),
			isNull(postTable.parentId),
			eq(postTable.content, "first post"),
		),
	)
	.limit(1);

if (!existingPost) {
	await database.insert(postTable).values({
		authorId: adminUser.id,
		parentId: null,
		content: "first post",
		createdAt: now,
		updatedAt: now,
	});
}
