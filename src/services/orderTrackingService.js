const RepairOrder = require("../models/RepairOrder");

const mockOrders = [
  new RepairOrder({
    id: 1,
    trackCode: "ST-2026-0042",
    deviceModel: "Lenovo ThinkPad T14",
    status: "IN_REPAIR",
    updatedAt: "2026-12-10T14:30:00Z",
    history: [
      { status: "ACCEPTED", date: "2026-12-09T10:00:00Z", comment: "Прийнято у сервіс" },
      { status: "DIAGNOSTICS", date: "2026-12-09T15:20:00Z", comment: "Виявлено несправність живлення" },
      { status: "IN_REPAIR", date: "2026-12-10T14:30:00Z", comment: "Заміна контролера живлення" }
    ]
  })
];

async function findOrderByTrackCode(trackCode) {
  return mockOrders.find((o) => o.trackCode === trackCode) || null;
}

module.exports = { findOrderByTrackCode };