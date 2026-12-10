const { createOrderTrackingController } = require("../src/controllers/orderTrackingController");

function createMockRes() {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
}

describe("orderTrackingController", () => {
  test("should_return_200_and_public_dto_when_order_exists", async () => {
    // ARRANGE
    const mockOrder = {
      id: 99,
      trackCode: "ST-2026-0042",
      deviceModel: "Lenovo ThinkPad T14",
      status: "IN_REPAIR",
      updatedAt: "2026-12-10T14:30:00Z",
      history: [{ status: "IN_REPAIR" }]
    };
    const mockService = { findByTrackCode: jest.fn().mockResolvedValue(mockOrder) };
    const controller = createOrderTrackingController(mockService);
    const req = { params: { trackCode: "ST-2026-0042" } };
    const res = createMockRes();

    // ACT
    await controller(req, res);

    // ASSERT
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      trackCode: "ST-2026-0042",
      deviceModel: "Lenovo ThinkPad T14",
      status: "IN_REPAIR",
      updatedAt: "2026-12-10T14:30:00Z",
      history: [{ status: "IN_REPAIR" }]
    });
  });

  test("should_normalize_lowercase_track_code_before_calling_service", async () => {
    // ARRANGE
    const mockService = { findByTrackCode: jest.fn().mockResolvedValue(null) };
    const controller = createOrderTrackingController(mockService);
    const req = { params: { trackCode: " st-2026-0042 " } };
    const res = createMockRes();

    // ACT
    await controller(req, res);

    // ASSERT
    expect(mockService.findByTrackCode).toHaveBeenCalledWith("ST-2026-0042");
  });

  test("should_return_400_when_track_code_format_is_invalid", async () => {
    // ARRANGE
    const mockService = { findByTrackCode: jest.fn() };
    const controller = createOrderTrackingController(mockService);
    const req = { params: { trackCode: "BAD-CODE" } };
    const res = createMockRes();

    // ACT
    await controller(req, res);

    // ASSERT
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: "Invalid track code format" });
    expect(mockService.findByTrackCode).not.toHaveBeenCalled();
  });

  test("should_return_404_when_order_is_not_found", async () => {
    // ARRANGE
    const mockService = { findByTrackCode: jest.fn().mockResolvedValue(null) };
    const controller = createOrderTrackingController(mockService);
    const req = { params: { trackCode: "ST-2026-9999" } };
    const res = createMockRes();

    // ACT
    await controller(req, res);

    // ASSERT
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ error: "Order not found" });
  });

  test("should_return_500_when_service_throws_unexpected_error", async () => {
    // ARRANGE
    const mockService = { findByTrackCode: jest.fn().mockRejectedValue(new Error("DB down")) };
    const controller = createOrderTrackingController(mockService);
    const req = { params: { trackCode: "ST-2026-0042" } };
    const res = createMockRes();

    // ACT
    await controller(req, res);

    // ASSERT
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: "Internal server error" });
  });
});