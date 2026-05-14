import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

/**
 * Test de verificación del setup de testing.
 * Comprueba que Vitest, Testing Library y jest-dom funcionan correctamente.
 */
describe("Test setup", () => {
  it("should render a simple component and assert with jest-dom matchers", () => {
    render(<div data-testid="hello">Hello Vitest!</div>);

    const element = screen.getByTestId("hello");

    expect(element).toBeInTheDocument();
    expect(element).toHaveTextContent("Hello Vitest!");
  });

  it("should handle basic assertions", () => {
    expect(1 + 1).toBe(2);
    expect({ a: 1 }).toEqual({ a: 1 });
  });
});
