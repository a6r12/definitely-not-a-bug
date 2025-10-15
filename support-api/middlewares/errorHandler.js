export function errorHandler(err, req, res, next) {
  console.error(err); // логируем ошибку в консоль

  const status = err.status || 500; // если статус не задан, по умолчанию 500
  const message = err.message || "Internal server error";

  res.status(status).json({ error: message });
}
