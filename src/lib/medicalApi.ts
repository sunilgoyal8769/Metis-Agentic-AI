import type {
  ConsultationPrepResult,
  GeneratedMedicalReport,
  HealthRiskAssessmentResult,
  LabReportAnalysisResult,
  MedicalImageAnalysisResult,
  MedicalReportCategory,
  MedicalVideoAnalysisResult,
  MedicationInfoResult,
  SymptomAnalysisResult,
  UrgencyLevel,
} from "../types/medical";
import { apiUrl, getClientTimeZone } from "./api";

async function parseMedicalResponse<T>(
  res: Response,
  fallback: string
): Promise<T> {
  const raw = await res.text();
  let data: Record<string, unknown> = {};
  if (raw) {
    try {
      data = JSON.parse(raw) as Record<string, unknown>;
    } catch {
      if (!res.ok) throw new Error(raw.slice(0, 220) || fallback);
    }
  }
  if (!res.ok) {
    throw new Error(
      typeof data.error === "string" && data.error.trim()
        ? data.error
        : `${fallback} (HTTP ${res.status})`
    );
  }
  return data as T;
}

export async function analyzeMedicalSymptoms(payload: {
  symptoms: string;
  symptomList: string[];
  onset: string;
  severity: string;
  frequency: string;
  duration: string;
  medicalHistory: string;
  profileSummary: string;
  photos?: File[];
}): Promise<SymptomAnalysisResult> {
  const form = new FormData();
  form.append("symptoms", payload.symptoms);
  form.append("symptomList", payload.symptomList.join(", "));
  form.append("onset", payload.onset);
  form.append("severity", payload.severity);
  form.append("frequency", payload.frequency);
  form.append("duration", payload.duration);
  form.append("medicalHistory", payload.medicalHistory);
  form.append("profileSummary", payload.profileSummary);
  form.append("clientTimeZone", getClientTimeZone());
  if (payload.photos) {
    for (const p of payload.photos.slice(0, 4)) {
      form.append("photos", p);
    }
  }
  const res = await fetch(apiUrl("/api/medical/symptoms"), {
    method: "POST",
    body: form,
  });
  return parseMedicalResponse<SymptomAnalysisResult>(
    res,
    "Symptom analysis failed."
  );
}

export async function analyzeMedicalImage(payload: {
  image: File;
  imageType: string;
  bodyLocation: string;
  duration: string;
  notes: string;
  profileSummary: string;
}): Promise<MedicalImageAnalysisResult> {
  const form = new FormData();
  form.append("image", payload.image);
  form.append("imageType", payload.imageType);
  form.append("bodyLocation", payload.bodyLocation);
  form.append("duration", payload.duration);
  form.append("notes", payload.notes);
  form.append("profileSummary", payload.profileSummary);
  form.append("clientTimeZone", getClientTimeZone());
  const res = await fetch(apiUrl("/api/medical/image"), {
    method: "POST",
    body: form,
  });
  return parseMedicalResponse<MedicalImageAnalysisResult>(
    res,
    "Medical image analysis failed."
  );
}

export async function analyzeMedicalVideoFrames(payload: {
  frames: File[];
  focusArea: string;
  notes: string;
  durationSec?: number;
  profileSummary: string;
}): Promise<MedicalVideoAnalysisResult> {
  const form = new FormData();
  for (const frame of payload.frames.slice(0, 8)) {
    form.append("frames", frame);
  }
  form.append("focusArea", payload.focusArea);
  form.append("notes", payload.notes);
  if (payload.durationSec) {
    form.append("durationSec", String(Math.round(payload.durationSec)));
  }
  form.append("profileSummary", payload.profileSummary);
  form.append("clientTimeZone", getClientTimeZone());
  const res = await fetch(apiUrl("/api/medical/video"), {
    method: "POST",
    body: form,
  });
  return parseMedicalResponse<MedicalVideoAnalysisResult>(
    res,
    "Medical video analysis failed."
  );
}

export async function analyzeMedicalReportDocument(payload: {
  document?: File | null;
  pastedText?: string;
  reportCategory: string;
  age?: string;
  sex?: string;
  pregnancyStatus?: string;
  notes?: string;
}): Promise<LabReportAnalysisResult> {
  const form = new FormData();
  if (payload.document) form.append("document", payload.document);
  if (payload.pastedText) form.append("pastedText", payload.pastedText);
  form.append("reportCategory", payload.reportCategory);
  if (payload.age) form.append("age", payload.age);
  if (payload.sex) form.append("sex", payload.sex);
  if (payload.pregnancyStatus)
    form.append("pregnancyStatus", payload.pregnancyStatus);
  if (payload.notes) form.append("notes", payload.notes);
  form.append("clientTimeZone", getClientTimeZone());

  const res = await fetch(apiUrl("/api/medical/report-analyze"), {
    method: "POST",
    body: form,
  });
  return parseMedicalResponse<LabReportAnalysisResult>(
    res,
    "Medical report analysis failed."
  );
}

export async function generateStructuredMedicalReport(payload: {
  category: MedicalReportCategory;
  title?: string;
  reason: string;
  patientSnapshot: string;
  reportedSymptoms: string;
  medicalHistory: string;
  documentReferences: string[];
  sourceContext: string;
}): Promise<
  Omit<GeneratedMedicalReport, "id" | "ownerId" | "createdAt" | "updatedAt">
> {
  const res = await fetch(apiUrl("/api/medical/report-generate"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      clientTimeZone: getClientTimeZone(),
    }),
  });
  return parseMedicalResponse<
    Omit<GeneratedMedicalReport, "id" | "ownerId" | "createdAt" | "updatedAt">
  >(res, "Report generation failed.");
}

export async function sendMedicalChatMessage(payload: {
  message: string;
  history: Array<{ role: "user" | "assistant"; content: string }>;
  profileContext: string;
  authorizedRecords: Array<{
    title: string;
    category: string;
    recordDate: string;
    summary: string;
  }>;
}): Promise<{
  reply: string;
  urgencyLevel: UrgencyLevel;
  emergencyAlert: boolean;
  emergencyGuidance: string;
}> {
  const res = await fetch(apiUrl("/api/medical/chat"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      clientTimeZone: getClientTimeZone(),
    }),
  });
  return parseMedicalResponse<{
    reply: string;
    urgencyLevel: UrgencyLevel;
    emergencyAlert: boolean;
    emergencyGuidance: string;
  }>(res, "Medical AI chat failed.");
}

export async function runHealthRiskAssessment(payload: {
  age?: number;
  biologicalSex?: string;
  heightCm?: number;
  weightKg?: number;
  activityLevel: string;
  sleepHours: string;
  dietHabits: string;
  smokingStatus: string;
  alcoholUse: string;
  existingConditions: string;
  familyHistory: string;
}): Promise<HealthRiskAssessmentResult> {
  const res = await fetch(apiUrl("/api/medical/risk-assessment"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      clientTimeZone: getClientTimeZone(),
    }),
  });
  return parseMedicalResponse<HealthRiskAssessmentResult>(
    res,
    "Health risk assessment failed."
  );
}

export async function lookupMedicationInfo(payload: {
  medicationName?: string;
  prescription?: File | null;
  currentMedications?: string;
  allergies?: string;
}): Promise<MedicationInfoResult> {
  const form = new FormData();
  if (payload.medicationName)
    form.append("medicationName", payload.medicationName);
  if (payload.prescription) form.append("prescription", payload.prescription);
  if (payload.currentMedications)
    form.append("currentMedications", payload.currentMedications);
  if (payload.allergies) form.append("allergies", payload.allergies);
  form.append("clientTimeZone", getClientTimeZone());

  const res = await fetch(apiUrl("/api/medical/medication"), {
    method: "POST",
    body: form,
  });
  return parseMedicalResponse<MedicationInfoResult>(
    res,
    "Medication information lookup failed."
  );
}

export async function generateConsultationPrep(payload: {
  specialty: string;
  appointmentReason: string;
  symptoms: string;
  timelineNotes: string;
  profileSummary: string;
  recentAssessments: Array<{ title: string; summary: string }>;
  authorizedRecords: Array<{
    title: string;
    recordDate: string;
    summary: string;
  }>;
}): Promise<ConsultationPrepResult> {
  const res = await fetch(apiUrl("/api/medical/consultation-prep"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      clientTimeZone: getClientTimeZone(),
    }),
  });
  return parseMedicalResponse<ConsultationPrepResult>(
    res,
    "Consultation preparation failed."
  );
}
