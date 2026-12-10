const TRACK_CODE_REGEX = /^ST-\d{4}-\d{4}$/;

function normalizeTrackCode(trackCode) {
  return typeof trackCode === "string" ? trackCode.trim().toUpperCase() : "";
}

function isValidTrackCode(trackCode) {
  return TRACK_CODE_REGEX.test(normalizeTrackCode(trackCode));
}

module.exports = { normalizeTrackCode, isValidTrackCode };