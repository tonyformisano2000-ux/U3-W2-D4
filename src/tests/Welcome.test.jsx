import { describe, expect, it } from "vitest"
import Welcome from "../components/Welcome"
import { render, screen } from "@testing-library/react"

describe("montaggio iniziale", () => {
  it("controlla che componenti si montano correttamente", () => {
    render(<Welcome />)
    const titolo = screen.getByText(/Benvenuti in EpiBooks!/i)
    expect(titolo).toBeInTheDocument()
  })
})
