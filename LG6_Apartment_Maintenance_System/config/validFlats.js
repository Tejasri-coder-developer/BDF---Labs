const configuredFlats = (process.env.VALID_FLAT_NUMBERS || "")
  .split(",")
  .map((flat) => flat.trim().toUpperCase())
  .filter(Boolean);

const VALID_FLATS = new Set(configuredFlats);

function isValidFlatNumber(flatNumber) {
  return VALID_FLATS.has(String(flatNumber || "").trim().toUpperCase());
}

module.exports = { VALID_FLATS, isValidFlatNumber };
