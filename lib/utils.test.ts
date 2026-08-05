import { describe, expect, it } from "vitest"
import { cn } from "./utils"

describe("cn", () => {
  it("fusionne les classes de base", () => {
    expect(cn("px-4", "py-2")).toBe("px-4 py-2")
  })

  it("ignore les valeurs falsy", () => {
    expect(cn("px-4", false, undefined, null, "py-2")).toBe("px-4 py-2")
  })

  it("résout les conflits Tailwind en gardant la dernière classe", () => {
    expect(cn("px-4", "px-6")).toBe("px-6")
  })

  it("accepte les tableaux et objets conditionnels", () => {
    expect(cn(["text-sm"], { "font-bold": true, hidden: false })).toBe(
      "text-sm font-bold"
    )
  })
})
