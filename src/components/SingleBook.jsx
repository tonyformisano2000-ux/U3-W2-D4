import { Card } from "react-bootstrap"

const SingleBook = ({ changeSelectedBook, selectedBook, book }) => {
  return (
    <div data-testid="libro-selezionato">
      <Card
        onClick={() => changeSelectedBook(book.asin)}
        style={{
          border: selectedBook === book.asin ? "3px solid red" : "medium",
        }}
      >
        <Card.Img variant="top" src={book.img} />
        <Card.Body>
          <Card.Title style={{ color: "black" }}>{book.title}</Card.Title>
        </Card.Body>
      </Card>
    </div>
  )
}

export default SingleBook
