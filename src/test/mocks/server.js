import { setupServer } from "msw/node";
import { handlers } from "./handlers";

/**
 * Servidor MSW para tests.
 * Se configura en setupFiles de Vitest y se usa en cada test suite.
 *
 * @example
 * import { server } from "../test/mocks/server";
 *
 * beforeAll(() => server.listen());
 * afterEach(() => server.resetHandlers());
 * afterAll(() => server.close());
 */
export const server = setupServer(...handlers);
