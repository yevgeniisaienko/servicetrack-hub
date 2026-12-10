class RepairOrder {
  constructor({ id, trackCode, deviceModel, status, updatedAt, history = [] }) {
    this.id = id;
    this.trackCode = trackCode;
    this.deviceModel = deviceModel;
    this.status = status;
    this.updatedAt = updatedAt;
    this.history = history;
  }
}

module.exports = RepairOrder;