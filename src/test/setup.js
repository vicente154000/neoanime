import "@testing-library/jest-dom/vitest";
import { server } from "./mocks/server";

// Arrancar MSW antes de todos los tests
beforeAll(() => server.listen({ onUnhandledRequest: "warn" }));

// Resetear handlers después de cada test (para aislar tests)
afterEach(() => server.resetHandlers());

// Cerrar servidor después de todos los tests
afterAll(() => server.close());
