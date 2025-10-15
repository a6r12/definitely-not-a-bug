import * as calculateDateService from "../services/calculateDateService.js";

export const calculateDate = (req, res, next) => {
  const days = Number(req.query.days);
  if (isNaN(days))
    return next({ status: 400, message: "Parameter 'days' must be number" });

  const result = calculateDateService.calculateDate(days);
  res.json(result);
};