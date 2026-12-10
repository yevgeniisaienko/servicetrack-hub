const { normalizeTrackCode, isValidTrackCode } = require("../utils/trackCodeValidator");
const { findOrderByTrackCode } = require("../services/orderTrackingService");

function toPublicOrderDto(order) {
  return {
    trackCode: order.trackCode,
    deviceModel: order.deviceModel,
    status: order.status,
    updatedAt: order.updatedAt,
    history: order.history
  };
}

async function getOrderStatus(req, res) {
  try {
    const normalized = normalizeTrackCode(req.params.trackCode);
    if (!isValidTrackCode(normalized)) {
      return res.status(400).json({ error: "Invalid track code format" });
    }
    const order = await findOrderByTrackCode(normalized);
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    return res.status(200).json(toPublicOrderDto(order));
  } catch (err) {
    return res.status(500).json({ error: "Internal server error" });
  }
}

module.exports = { getOrderStatus };