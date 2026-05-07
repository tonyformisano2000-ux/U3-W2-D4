import { describe, expect, it } from "vitest"
import CommentArea from "../components/CommentArea"
import { render, screen } from "@testing-library/react"

describe("montaggio iniziale", () => {
  it("controlla che componenti si montano correttamente", () => {
    render(<CommentArea />)

    const div = screen.getByTestId(/comment-area/i)
    expect(div).toBeInTheDocument()
  })
})
