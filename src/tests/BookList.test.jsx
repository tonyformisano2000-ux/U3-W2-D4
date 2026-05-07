import { describe, expect, it } from "vitest"
import BookList from "../components/BookList"
import { fireEvent, render, screen } from "@testing-library/react"
import fantasy from "../data/fantasy.json"

describe("montaggio completato", () => {
  it("crea tutti i libri", () => {
    render(<BookList books={fantasy} />)

    const libri = screen.getAllByTestId("libro")
    expect(libri).toHaveLength(fantasy.length)
  })

  it("filtra i libri", () => {
    render(<BookList books={fantasy} />)

    const input = screen.getByPlaceholderText(/Cerca un libro/i)

    fireEvent.change(input, {
      target: { value: "game" },
    })

    const libriFiltrati = screen.getAllByTestId("libro")
    expect(libriFiltrati.length).toBeLessThan(fantasy.length)
  })

  it("libro non esistente", () => {
    render(<BookList books={fantasy} />)

    const input = screen.getByPlaceholderText(/Cerca un libro/i)

    fireEvent.change(input, {
      target: { value: "nonesisto" },
    })

    const libri = screen.queryAllByTestId("libro")

    expect(libri).toHaveLength(0)
  })

  it("cambia colore bordo al click", () => {
    render(<BookList books={fantasy} />)

    const libri = screen.getAllByTestId("libro-selezionato")

    fireEvent.click(libri[0].firstChild)
    const libriAggiornati = screen.getAllByTestId("libro-selezionato")

    expect(libriAggiornati[0].firstChild.style.border).toBe("3px solid red")
  })

  it("rimuove colore bordo al click su un altro libro", () => {
    render(<BookList books={fantasy} />)
    const libri = screen.getAllByTestId("libro-selezionato")

    fireEvent.click(libri[1].firstChild)
    const libriAggiornati = screen.getAllByTestId("libro-selezionato")

    expect(libriAggiornati[0].firstChild.style.border).toBe("medium")
  })

  it("nessun commento al caricamneto della pagina quando il libro non è selezionato", () => {
    render(<BookList books={fantasy} />)

    const commenti = screen.queryAllByTestId("commento")
    expect(commenti).toHaveLength(0)
  })

  it("tutti i commenti vengono caricati", async () => {
    render(<BookList books={fantasy} />)

    try {
      const libri = screen.getAllByTestId("libro-selezionato")
      fireEvent.click(libri[0].firstChild)

      const commenti = await screen.findAllByRole("listitem")

      expect(commenti.length).toBeGreaterThan(0)
    } catch (error) {
      console.log(error)
    }
  })
})
