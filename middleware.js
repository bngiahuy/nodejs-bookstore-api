const logMiddleware = (req, res, next) => {
	const timestamp = new Date().toISOString();
	console.log(`[${timestamp}] - [${req.method}] - [${req.originalUrl}]`);
	next();
};

const errorMiddleware = (err, req, res, next) => {
	console.error(err.stack);
	res.status(500).send('Something broke!');
};

module.exports = {logMiddleware, errorMiddleware}
