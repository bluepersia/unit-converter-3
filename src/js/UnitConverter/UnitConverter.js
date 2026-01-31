import { convert } from "./utils.js";

export default function UnitConverter(el) {
  //--FIELDS--//
  const inputEl = document.getElementById("unit-conv-input");
  const btn = el.querySelector("[data-btn]");
  const lengthEl = el.querySelector("[data-length]");
  const volumeEl = el.querySelector("[data-volume]");
  const massEl = el.querySelector("[data-mass]");

  //--CONSTRUCTION--//
  btn.addEventListener("click", handleBtnClick);

  //--INITIALIZATION--//

  //--FUNCTIONS: ORCHESTRATORS--//
  function handleBtnClick() {
    const conversions = convert(Number(inputEl.value));
    renderConversions(conversions);
  }

  //--FUNCTIONS: RENDERERS--//
  function renderConversions(conversions) {
    lengthEl.textContent = `${conversions.value} meters = ${conversions.feet} feet | ${conversions.value} feet = ${conversions.meters} meters`;
    volumeEl.textContent = `${conversions.value} liters = ${conversions.gallons} gallons | ${conversions.value} gallons = ${conversions.liters} liters`;
    massEl.textContent = `${conversions.value} kilos = ${conversions.pounds} pounds | ${conversions.value} pounds = ${conversions.kilos} kilos`;
  }
}
