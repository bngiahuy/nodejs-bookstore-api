const books = [
	{
		id: 1,
		title: 'The Great Gatsby',
		author: 'F. Scott Fitzgerald',
		year: 1925,
	},
	{
		id: 2,
		title: 'To Kill a Mockingbird',
		author: 'Harper Lee',
		year: 1960,
	},
	{
		id: 3,
		title: '1984',
		author: 'George Orwell',
		year: 1949,
	},
	{
		id: 4,
		title: 'Pride and Prejudice',
		author: 'Jane Austen',
		year: 1813,
	},
	{
		id: 5,
		title: 'The Catcher in the Rye',
		author: 'J.D. Salinger',
		year: 1951,
	},
	{
		id: 6,
		title: 'The Hobbit',
		author: 'J.R.R. Tolkien',
		year: 1937,
	},
	{
		id: 7,
		title: 'Moby-Dick',
		author: 'Herman Melville',
		year: 1851,
	},
	{
		id: 8,
		title: 'War and Peace',
		author: 'Leo Tolstoy',
		year: 1869,
	},
	{
		id: 9,
		title: 'The Lord of the Rings',
		author: 'J.R.R. Tolkien',
		year: 1954,
	},
	{
		id: 10,
		title: 'The Alchemist',
		author: 'Paulo Coelho',
		year: 1988,
	},
];

const express = require('express');
const { logMiddleware, errorMiddleware } = require('./middleware');
const app = express();
app.use(express.json());

app.use(logMiddleware);

const getBooksAsync = () => {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			resolve(books);
		}, 1000);
	});
};

app.get('/api/books', async (req, res) => {
	try {
		const data = await getBooksAsync();
		return res.json(data);
	} catch (error) {
		return res.sendStatus(500);
	}
});

const findBookByIdAsync = (id) => {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			const book = books.find((b) => b.id === id);
			if (book) {
				resolve(book);
			} else {
				reject(new Error('Book not found'));
			}
		}, 500);
	});
};

app.get('/api/books/:id', async (req, res) => {
	try {
		const { id } = req.params;
		const result = await findBookByIdAsync(parseInt(id));
		return res.json(result);
	} catch (error) {
		return res.sendStatus(404);
	}
});

const isNotValid = (body) => {
	const { title, author, year } = body;

	if (!title) {
		return 'Title is required!';
	} else if (!author) {
		return 'Author is required!';
	} else if (year < 0 || year > 2025) {
		return 'Year is not valid!';
	} else {
		return null;
	}
};

const getLastId = () => {
	const n = books.length;
	if (n === 0) return 0;
	return books[n - 1].id;
};

app.post('/api/books', (req, res) => {
	const body = req.body;

	const message = isNotValid(body);
	if (message !== null) {
		return res.status(400).json({ message: message });
	}

	const lastId = getLastId();
	body.id = lastId + 1;
	books.push(body);
	return res.status(201).json(body);
});

app.put('/api/books/:id', (req, res) => {
	const { id: bookId } = req.params;
	const result = books.findIndex((e) => e.id === parseInt(bookId));
	if (result === -1) {
		return res.sendStatus(404);
	}

	const { title, author, year } = req.body;

	books[result].title = title || books[result].title;
	books[result].author = author || books[result].author;
	books[result].year = year || books[result].year;

	return res.status(200).json(books[result]);
});

app.delete('/api/books/:id', (req, res) => {
	const { id: bookId } = req.params;
	const result = books.findIndex((e) => e.id === parseInt(bookId));
	if (result === -1) {
		return res.sendStatus(404);
	}

	const deleted = books.splice(result, 1);

	return res.status(200).json(deleted);
});

app.use(errorMiddleware);

app.listen(5000, () => {
	console.log(`App's listening on port 5000`);
});
