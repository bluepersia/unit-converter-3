const METER_TO_FEET = 3.281;
const LITER_TO_GALLON = 0.264;
const KILOGRAM_TO_POUND = 2.204;

function round(value) {
  return Math.round(value * 1000) / 1000;
}

function convert(value) {
  return {
    value,
    feet: round(value * METER_TO_FEET),
    gallons: round(value * LITER_TO_GALLON),
    pounds: round(value * KILOGRAM_TO_POUND),
    meters: round(value / METER_TO_FEET),
    liters: round(value / LITER_TO_GALLON),
    kilos: round(value / KILOGRAM_TO_POUND),
  };
}

export { convert };
