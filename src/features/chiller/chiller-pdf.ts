import type { CalculationResult, EquipmentRow } from "./chiller-types";

const numberFormat = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 });

function format(value: number) {
  return numberFormat.format(value);
}

function pdfText(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
    .replace(/[^\x20-\x7E]/g, " ");
}

function createPdf(lines: string[]) {
  const content = ["BT", "/F1 16 Tf", "48 752 Td"];
  lines.forEach((line, index) => {
    if (index > 0) content.push("0 -18 Td");
    content.push(`(${pdfText(line)}) Tj`);
    if (index === 0) content.push("/F1 10 Tf");
  });
  content.push("ET");
  const stream = content.join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return pdf;
}

export function downloadChillerReport(rows: EquipmentRow[], result: CalculationResult) {
  const lines = [
    "Brewery Chiller Sizing Calculator",
    "Six Row Brewing | Preliminary capacity planning report",
    "",
    `Total installed tank volume: ${format(result.totalInstalledVolume)} L`,
    `Simultaneous cooling volume: ${format(result.simultaneousCoolingVolume)} L`,
    `Equipment cooling load: ${format(result.equipmentCoolingLoad)} kcal/hr`,
    `Additional heat load: ${format(result.additionalCoolingLoad)} kcal/hr`,
    `Total cooling load: ${format(result.totalCoolingLoad)} kcal/hr`,
    `Base capacity: ${format(result.baseCapacityTr)} TR | ${format(result.baseCapacityKw)} kW`,
    `Design capacity (${format(result.safetyMargin)}% margin): ${format(result.designCapacityTr)} TR | ${format(result.designCapacityKw)} kW`,
    `Existing usable chiller capacity: ${format(result.existingCapacityTr)} TR`,
    `Additional chiller capacity required: ${format(result.additionalCapacityTr)} TR | ${format(result.additionalCapacityKw)} kW`,
    "",
    "Equipment rows",
  ];
  rows.forEach((row, index) => {
    lines.push(
      `Equipment ${index + 1}: ${format(row.volume)} L x ${format(row.simultaneous)} simultaneous = ${format(result.equipmentCoolingLoad)} kcal/hr`,
    );
  });
  lines.push(
    "",
    "Formula: volume x simultaneous quantity x density x specific heat x temperature difference / pull-down time.",
    "This preliminary estimate does not replace manufacturer selection data.",
  );
  const blob = new Blob([createPdf(lines)], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "brewery-chiller-calculation-report.pdf";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}


