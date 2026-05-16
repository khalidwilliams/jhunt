import { vi } from "vitest";
import { createTestDatabase, runMigrations } from "./db/testUtils.js";

const testDb = createTestDatabase();
runMigrations(testDb);

vi.mock("../src/db/index.ts", () => ({
  db: testDb,
  initializeDatabase: vi.fn(),
}));

export { testDb };

