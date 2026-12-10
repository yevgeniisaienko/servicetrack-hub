const { isValidTrackCode } = require("../utils/trackCodeValidator");
const { findOrderByTrackCode } = require("../services/orderTrackingService");

async function getOrderStatus(req, res) {
  const { trackCode } = req.params;
  if (!isValidTrackCode(trackCode)) {
    return res.status(400).json({ error: "Invalid track code format" });
  }
  const order = await findOrderByTrackCode(trackCode);
  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }
  return res.status(200).json(order);
}

module.exports = { getOrderStatus };