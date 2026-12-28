// The instructor's Data rule requires every request to contain a valid flat number.
// Configure the apartment's actual flat numbers in VALID_FLAT_NUMBERS in your .env file.
const configuredFlats = (process.env.VALID_FLAT_NUMBERS || "")
  .split(",")
  .map((flat) => flat.trim().toUpperCase())
  .filter(Boolean);

const VALID_FLATS = new Set(configuredFlats);

function isValidFlatNumber(flatNumber) {
  return VALID_FLATS.has(String(flatNumber || "").trim().toUpperCase());
}

module.exports = { VALID_FLATS, isValidFlatNumber };
