import { Resend } from "resend";

const inbox = "sixrowbrewing@gmail.com";
const invalid = () => Response.json({ error: "Check your email, callback number and calculator inputs." }, { status: 400 });
const unavailable = () => Response.json({ error: "Email is temporarily unavailable. Please try again." }, { status: 503 });
const format = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
const validNumber = (value: unknown, min = 0) => typeof value === "number" && Number.isFinite(value) && value >= min;

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) return invalid();
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return invalid();
  const data = await request.json().catch(() => null);
  if (!data || typeof data !== "object") return invalid();
  const { email, phone, callback, rows, assumptions, requestId } = data as Record<string, unknown>;
  if (typeof email !== "string" || email.length > 254 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)
    || typeof callback !== "boolean" || (callback && (typeof phone !== "string" || !/^\+?[\d ()-]{7,24}$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))))
    || typeof requestId !== "string" || !/^[a-f0-9-]{36}$/i.test(requestId)
    || !Array.isArray(rows) || rows.length < 1 || rows.length > 50 || !rows.every((row) => row && typeof row === "object" && validateRow(row as Record<string, unknown>))
    || !assumptions || typeof assumptions !== "object" || !validateAssumptions(assumptions as Record<string, unknown>)) return invalid();

  const safeRows = rows as Array<Record<string, unknown>>;
  const safeAssumptions = assumptions as Record<string, number>;
  const equipmentLoads = safeRows.map((row) => {
    const delta = Number(row.initialTemp) - Number(row.targetTemp);
    return Number(row.volume) * Number(row.simultaneous) * delta / Number(row.pullDownTime);
  });
  const equipmentTotal = equipmentLoads.reduce((sum, value) => sum + value, 0);
  const total = equipmentTotal + safeAssumptions.additionalHeatLoad;
  const design = total * (1 + safeAssumptions.safetyMargin / 100);
  const additionalCapacity = Math.max(0, design - safeAssumptions.existingCapacityTr * 3024);
  const summary = [
    "Brewery Chiller Sizing Calculator",
    "",
    "Total installed tank volume: " + format(safeRows.reduce((sum, row) => sum + Number(row.volume) * Number(row.quantity), 0)) + " L",
    "Simultaneous cooling volume: " + format(safeRows.reduce((sum, row) => sum + Number(row.volume) * Number(row.simultaneous), 0)) + " L",
    "Equipment cooling load: " + format(equipmentTotal) + " kcal/hr",
    "Additional heat load: " + format(safeAssumptions.additionalHeatLoad) + " kcal/hr",
    "Total cooling capacity: " + format(total) + " kcal/hr | " + format(total / 860) + " kW | " + format(total / 3024) + " TR",
    "Design capacity: " + format(design) + " kcal/hr | " + format(design / 860) + " kW | " + format(design / 3024) + " TR",
    "Additional chiller capacity required: " + format(additionalCapacity) + " kcal/hr | " + format(additionalCapacity / 860) + " kW | " + format(additionalCapacity / 3024) + " TR",
    "",
    "This preliminary estimate does not replace manufacturer selection data.",
  ].join("\n");

  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !from) return unavailable();
  try {
    const { data: sent, error } = await new Resend(key).batch.send([
      { from, to: [inbox], replyTo: email, subject: callback ? "Brewery chiller sizing lead — callback requested" : "Brewery chiller sizing lead", text: ["Reader: " + email, callback ? "Callback requested: " + phone : "Email summary only", "", summary].join("\n") },
      { from, to: [email], replyTo: inbox, subject: "Your brewery chiller sizing summary from Six Row Brewing", text: ["Here is the brewery chiller sizing summary you requested.", "", summary, "", "Six Row Brewing"].join("\n") },
    ], { idempotencyKey: "brewery-chiller/" + requestId });
    if (error || sent?.data?.length !== 2) return unavailable();
    return Response.json({ ok: true });
  } catch {
    return unavailable();
  }
}

function validateRow(row: Record<string, unknown>) {
  return validNumber(row.volume, Number.MIN_VALUE) && validNumber(row.quantity, 1) && Number.isInteger(row.quantity)
    && validNumber(row.simultaneous, 1) && Number.isInteger(row.simultaneous) && Number(row.simultaneous) <= Number(row.quantity)
    && validNumber(row.pullDownTime, Number.MIN_VALUE)
    && typeof row.initialTemp === "number" && Number.isFinite(row.initialTemp) && typeof row.targetTemp === "number" && Number.isFinite(row.targetTemp) && row.initialTemp > row.targetTemp;
}

function validateAssumptions(assumptions: Record<string, unknown>) {
  const fields = ["additionalHeatLoad", "existingCapacityTr", "safetyMargin"];
  return fields.every((field) => validNumber(assumptions[field])) && Number(assumptions.safetyMargin) <= 40;
}


