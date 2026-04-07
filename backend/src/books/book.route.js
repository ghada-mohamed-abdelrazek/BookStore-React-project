const express = require('express');
const Book = require('./book.model');
const { postaBook, getAllBooks, getSingleBook, UpdateBook, deleteABook } = require('./book.controller');
const verifyAdminToken = require('../middleware/verifyAdminToken');
const router = express.Router();


//Post a Book
router.post("/create-book",verifyAdminToken, postaBook)

// Get All Book
router.get("/", getAllBooks)

// Get Single Book EndPoint
router.get("/:id",getSingleBook )

//Update Book Data
router.put("/edit/:id",verifyAdminToken, UpdateBook)

// Delete A Book
router.delete("/:id",verifyAdminToken, deleteABook)

module.exports = router;