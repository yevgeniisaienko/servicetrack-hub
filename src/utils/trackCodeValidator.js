const TRACK_CODE_REGEX = /^ST-\d{4}-\d{4}$/;

function isValidTrackCode(trackCode) {
  if (typeof trackCode !== "string") return false;
  return TRACK_CODE_REGEX.test(trackCode);
}

module.exports = { isValidTrackCode };