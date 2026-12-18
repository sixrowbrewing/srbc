export interface EquipmentRow {
  id: number;
  volume: number;
  quantity: number;
  simultaneous: number;
  initialTemp: number;
  targetTemp: number;
  pullDownTime: number;
}

export interface CapacityAssumptions {
  additionalHeatLoad: number;
  existingCapacityTr: number;
  safetyMargin: number;
}

export interface CalculationResult {
  totalInstalledVolume: number;
  simultaneousCoolingVolume: number;
  temperatureDifference: number;
  equipmentCoolingLoad: number;
  additionalCoolingLoad: number;
  totalCoolingLoad: number;
  baseCapacityTr: number;
  baseCapacityKw: number;
  designCapacityTr: number;
  designCapacityKw: number;
  existingCapacityTr: number;
  additionalCapacityTr: number;
  additionalCapacityKw: number;
  additionalCapacityKcal: number;
  safetyMargin: number;
}

export const defaultCapacityAssumptions: CapacityAssumptions = {
  additionalHeatLoad: 0,
  existingCapacityTr: 0,
  safetyMargin: 25,
};

export function createEquipmentRow(id: number): EquipmentRow {
  return {
    id,
    volume: 600,
    quantity: 11,
    simultaneous: 11,
    initialTemp: 25,
    targetTemp: 2,
    pullDownTime: 15,
  };
}

export function calculateChillerLoad(row: EquipmentRow, assumptions: CapacityAssumptions): CalculationResult {
  const temperatureDifference = row.initialTemp - row.targetTemp;
  const equipmentCoolingLoad = row.volume * row.simultaneous * temperatureDifference / row.pullDownTime;
  const totalCoolingLoad = equipmentCoolingLoad + assumptions.additionalHeatLoad;
  const designCapacityKcal = totalCoolingLoad * (1 + assumptions.safetyMargin / 100);
  const existingCapacityKcal = assumptions.existingCapacityTr * 3024;
  const additionalCapacityKcal = Math.max(0, designCapacityKcal - existingCapacityKcal);

  return {
    totalInstalledVolume: row.volume * row.quantity,
    simultaneousCoolingVolume: row.volume * row.simultaneous,
    temperatureDifference,
    equipmentCoolingLoad,
    additionalCoolingLoad: assumptions.additionalHeatLoad,
    totalCoolingLoad,
    baseCapacityTr: totalCoolingLoad / 3024,
    baseCapacityKw: totalCoolingLoad / 860,
    designCapacityTr: designCapacityKcal / 3024,
    designCapacityKw: designCapacityKcal / 860,
    existingCapacityTr: assumptions.existingCapacityTr,
    additionalCapacityTr: additionalCapacityKcal / 3024,
    additionalCapacityKw: additionalCapacityKcal / 860,
    additionalCapacityKcal,
    safetyMargin: assumptions.safetyMargin,
  };
}

export function validateEquipmentRow(row: EquipmentRow) {
  return row.volume > 0 && row.quantity > 0 && Number.isInteger(row.quantity)
    && row.simultaneous > 0 && Number.isInteger(row.simultaneous) && row.simultaneous <= row.quantity
    && row.initialTemp > row.targetTemp && row.pullDownTime > 0;
}

export function validateCapacityAssumptions(assumptions: CapacityAssumptions) {
  return Object.values(assumptions).every((value) => Number.isFinite(value) && value >= 0)
    && assumptions.safetyMargin <= 40;
}


