const Book = require("./book.model");


// Post A Book
const postaBook = async (req, res) => {
    try {
        const newBook = await Book({...req.body});
        await newBook.save();
        res. status(200).send({message: "Book Posted Successfully", book: newBook})
    }catch(error){
        console.error("Error creating book", error);
        res.status(500).send({message: "Falid to create book "})
    }
} 

// Get All Book
const getAllBooks =  async (req, res) => {
    try {
        const books = await Book.find().sort({ createdAt: -1});
        res.status(200).send(books)
        
    } catch (error) {
        console.error("Error fetching books", error);
        res.status(500).send({message: "Failed to fetch books"})
    }
}

//Get Single Book
const getSingleBook =  async (req, res) => {
    try {
        const {id} = req.params;
        const book = await Book.findById(id);
        res.status(200).send(book)
        if(!book) {
            res. status(404).send({message: "Book Not Found!"})
        }
        
    } catch (error) {
        console.error("Error fetching books", error);
        res.status(500).send({message: "Failed to fetch books"})
    }
}

//  Update Book
const UpdateBook = async (req, res) => {
    try {
        const {id} = req.params;
        const updatedBook =  await Book.findByIdAndUpdate(id, req.body, {new: true});
        if(!updatedBook) {
            res.status(404).send({message: "Book is not Found!"})
        }
        res.status(200).send({
            message: "Book updated successfully",
            book: updatedBook
        })
    } catch (error) {
        console.error("Error updating a book", error);
        res.status(500).send({message: "Failed to update a book"})
    }
}

// Delete A Book
const deleteABook = async (req, res) => {
    try {
        const {id} = req.params;
        const deletedBook =  await Book.findByIdAndDelete(id);
        if(!deletedBook) {
            res.status(404).send({message: "Book is not Found!"})
        }
        res.status(200).send({
            message: "Book deleted successfully",
            book: deletedBook
        })
    } catch (error) {
        console.error("Error deleting a book", error);
        res.status(500).send({message: "Failed to delete a book"})
    }
};

module.exports ={
    postaBook,
    getAllBooks,
    getSingleBook,
    UpdateBook,
    deleteABook
}