const { normalizeTrackCode, isValidTrackCode } = require("../src/utils/trackCodeValidator");

describe("trackCodeValidator", () => {
  test("should_return_true_when_track_code_matches_standard_format", () => {
    // ARRANGE
    const code = "ST-2026-0042";
    // ACT
    const result = isValidTrackCode(code);
    // ASSERT
    expect(result).toBe(true);
  });

  test("should_return_true_when_track_code_has_spaces_and_lowercase", () => {
    // ARRANGE
    const rawCode = "  st-2026-0042  ";
    // ACT
    const result = isValidTrackCode(rawCode);
    // ASSERT
    expect(result).toBe(true);
  });

  test("should_normalize_whitespace_and_case_when_valid_string_provided", () => {
    // ARRANGE
    const rawCode = "  st-2026-0001 ";
    // ACT
    const normalized = normalizeTrackCode(rawCode);
    // ASSERT
    expect(normalized).toBe("ST-2026-0001");
  });

  test("should_return_false_when_track_code_prefix_is_invalid", () => {
    // ARRANGE
    const invalidCode = "XX-2026-0042";
    // ACT
    const result = isValidTrackCode(invalidCode);
    // ASSERT
    expect(result).toBe(false);
  });

  test("should_return_false_when_track_code_is_empty_string", () => {
    // ARRANGE
    const emptyCode = "";
    // ACT
    const result = isValidTrackCode(emptyCode);
    // ASSERT
    expect(result).toBe(false);
  });

  test("should_return_false_when_track_code_is_null_or_non_string", () => {
    // ARRANGE
    const nullInput = null;
    const numInput = 12345;
    // ACT & ASSERT
    expect(isValidTrackCode(nullInput)).toBe(false);
    expect(isValidTrackCode(numInput)).toBe(false);
  });
});