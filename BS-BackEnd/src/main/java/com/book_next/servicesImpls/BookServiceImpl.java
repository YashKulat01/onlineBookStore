/**
 * 	AUTHOR:-> YASH KULAT
 */
package com.book_next.servicesImpls;

import java.util.List;
import java.util.Optional;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import com.book_next.dtos.BookDTO;
import com.book_next.entities.Book;
import com.book_next.entities.Category;
import com.book_next.enums.BookCategory;
import com.book_next.exceptions.NotFoundException;
import com.book_next.repositories.BookCategoryRepository;
import com.book_next.repositories.BookRepository;
import com.book_next.services.BookService;
import com.book_next.services.FileService;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;

/**
 * THIS IS BOOK SERVICE IMPL CLASS;
 */

@Service
public class BookServiceImpl implements BookService {

	@Autowired
	private BookRepository bookRepository;

	@Autowired
	private BookCategoryRepository bookCategoryRepository;

	@Autowired
	private ModelMapper modelMapper;

	@PersistenceContext
	private EntityManager entityManager;

	@Autowired
	private FileService fileService;
	
	private final String path = "uploads/books/";
	
//	ADD BOOK SECTION------------------------------------------------------------------------------
	@Override
	public BookDTO addBook(BookDTO bookDTO , MultipartFile image) {

		Book book = modelMapper.map(bookDTO, Book.class);

		Optional<Book> bookWithIsbn = bookRepository.findByBookIsbn(bookDTO.getBookIsbn());
		Optional<Book> bookWithTitle = bookRepository.findByBookTitle(bookDTO.getBookTitle());

		if (bookWithIsbn.isPresent() && bookWithTitle.isPresent()
				&& !bookWithIsbn.get().getBookId().equals(bookWithTitle.get().getBookId())) {
			throw new ResponseStatusException(HttpStatus.CONFLICT,
					"A book with this title or ISBN already exists.");
		}

		Optional<Book> existingBook = bookWithIsbn.isPresent() ? bookWithIsbn : bookWithTitle;
		if (existingBook.isPresent() && !existingBook.get().isDeleted()) {
			throw new ResponseStatusException(HttpStatus.CONFLICT,
					"A book with this title or ISBN already exists.");
		}

		Category bookCategory = bookCategoryRepository.findByBookCategory(bookDTO.getBookCategory())
				.orElseThrow(() -> new NotFoundException("Book category not found !!"));
		
		book.setCategory(bookCategory);

		if (existingBook.isPresent()) {
			Book removedBook = existingBook.get();
			removedBook.setBookTitle(book.getBookTitle());
			removedBook.setBookAuthor(book.getBookAuthor());
			removedBook.setBookPublisher(book.getBookPublisher());
			removedBook.setBookIsbn(book.getBookIsbn());
			removedBook.setBookDescription(book.getBookDescription());
			removedBook.setBookPrice(book.getBookPrice());
			removedBook.setCategory(bookCategory);
			book = removedBook;
		}

		String imgName = fileService.uploadFile(image, path);
		
		book.setBookImage(imgName);
		book.setDeleted(false);
		
		Book savedBook = bookRepository.save(book);

		return modelMapper.map(savedBook, BookDTO.class);
	}
// -----------------------------------------------------------------------------------------------

//	GET BOOKS BY CATEGORY SECTION ----------------------------------------------------------------
	@Override
	public List<BookDTO> getBooksByCategory(BookCategory bookCategory) {

		return bookRepository.findByCategory_BookCategoryAndDeletedFalse(bookCategory).stream()
				.map(t -> modelMapper.map(t, BookDTO.class)).toList();
	}
// -----------------------------------------------------------------------------------------------

//	GET ALL BOOKS SECTION ------------------------------------------------------------------------
	@Override
	public List<BookDTO> getAllBooks() {

		return bookRepository.findByDeletedFalse().stream().map(t -> modelMapper.map(t, BookDTO.class)).toList();
	}
// -----------------------------------------------------------------------------------------------

//	DELETE BOOK SECTION --------------------------------------------------------------------------
	@Override
	@Transactional
	public void deleteBook(String bookName) {

		Book removedBook = bookRepository.findByBookTitleAndDeletedFalse(bookName)
				.orElseThrow(() -> new NotFoundException("Book not found !!"));

		removedBook.setDeleted(true);
		bookRepository.save(removedBook);
	}
// -----------------------------------------------------------------------------------------------

//	GET BOOK BY ID SECTION -----------------------------------------------------------------------
	@Override
	public BookDTO getBookById(int id) {

		Book book = bookRepository.findById(id).orElseThrow(() -> new NotFoundException("Book Not found !!"));
		if (book.isDeleted()) {
			throw new NotFoundException("Book Not found !!");
		}
		
		return modelMapper.map(book, BookDTO.class);
	}
// -----------------------------------------------------------------------------------------------

}
