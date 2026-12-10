const { normalizeTrackCode, isValidTrackCode } = require("../utils/trackCodeValidator");
const { OrderTrackingService } = require("../services/orderTrackingService");
const { HTTP_STATUS, ERROR_MESSAGES } = require("../constants/httpConstants");

function toPublicOrderDto(order) {
  return {
    trackCode: order.trackCode,
    deviceModel: order.deviceModel,
    status: order.status,
    updatedAt: order.updatedAt,
    history: order.history
  };
}

function createOrderTrackingController(trackingService = new OrderTrackingService()) {
  return async function getOrderStatus(req, res) {
    try {
      const normalized = normalizeTrackCode(req.params.trackCode);
      if (!isValidTrackCode(normalized)) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({ error: ERROR_MESSAGES.INVALID_TRACK_CODE });
      }
      const order = await trackingService.findByTrackCode(normalized);
      if (!order) {
        return res.status(HTTP_STATUS.NOT_FOUND).json({ error: ERROR_MESSAGES.ORDER_NOT_FOUND });
      }
      return res.status(HTTP_STATUS.OK).json(toPublicOrderDto(order));
    } catch (err) {
      return res.status(HTTP_STATUS.INTERNAL_ERROR).json({ error: ERROR_MESSAGES.INTERNAL_ERROR });
    }
  };
}

module.exports = {
  createOrderTrackingController,
  getOrderStatus: createOrderTrackingController()
};