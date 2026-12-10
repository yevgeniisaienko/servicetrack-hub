const HTTP_STATUS = Object.freeze({
  OK: 200,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  INTERNAL_ERROR: 500
});

const ERROR_MESSAGES = Object.freeze({
  INVALID_TRACK_CODE: "Invalid track code format",
  ORDER_NOT_FOUND: "Order not found",
  INTERNAL_ERROR: "Internal server error"
});

module.exports = { HTTP_STATUS, ERROR_MESSAGES };