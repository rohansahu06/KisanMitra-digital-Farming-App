
import { GoogleGenAI } from "@google/genai";
import { env } from "../config/env";

export interface PlantMedicine {
  name: string;
  activeIngredient: string;
  purpose: string;
  searchQuery: string;
}

export interface PlantDiagnosis {
  plantName: string;
  diseaseName: string;
  confidence: "Low" | "Medium" | "High";
  symptoms: string[];
  possibleCauses: string[];
  treatment: string[];
  precautions: string[];
  medicines: PlantMedicine[];
  additionalAdvice: string;
}

const ai = new GoogleGenAI({
  apiKey: env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    timeout: 60000,
  },
});

const MAX_IMAGE_SIZE = 8 * 1024 * 1024;

const SUPPORTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

const isNonEmptyString = (value: unknown): value is string => {
  return typeof value === "string" && value.trim().length > 0;
};

const isStringArray = (value: unknown): value is string[] => {
  return (
    Array.isArray(value) &&
    value.every(
      (item) => typeof item === "string" && item.trim().length > 0
    )
  );
};

const validateDiagnosis = (data: unknown): PlantDiagnosis => {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Invalid diagnosis response.");
  }

  const result = data as Record<string, unknown>;

  const validConfidence = ["Low", "Medium", "High"];

  if (
    !isNonEmptyString(result.plantName) ||
    !isNonEmptyString(result.diseaseName) ||
    typeof result.confidence !== "string" ||
    !validConfidence.includes(result.confidence) ||
    !isStringArray(result.symptoms) ||
    !isStringArray(result.possibleCauses) ||
    !isStringArray(result.treatment) ||
    !isStringArray(result.precautions) ||
    !isNonEmptyString(result.additionalAdvice) ||
    !Array.isArray(result.medicines)
  ) {
    throw new Error("Invalid diagnosis structure returned by Gemini.");
  }

  const medicines: PlantMedicine[] = result.medicines.map(
    (item: unknown) => {
      if (!item || typeof item !== "object" || Array.isArray(item)) {
        throw new Error("Invalid medicine information.");
      }

      const medicine = item as Record<string, unknown>;

      if (
        !isNonEmptyString(medicine.name) ||
        !isNonEmptyString(medicine.activeIngredient) ||
        !isNonEmptyString(medicine.purpose) ||
        !isNonEmptyString(medicine.searchQuery)
      ) {
        throw new Error("Incomplete medicine information.");
      }

      return {
        name: medicine.name.trim(),
        activeIngredient: medicine.activeIngredient.trim(),
        purpose: medicine.purpose.trim(),
        searchQuery: medicine.searchQuery.trim(),
      };
    }
  );

  const confidence =
    result.confidence as PlantDiagnosis["confidence"];

  return {
    plantName: result.plantName.trim(),
    diseaseName: result.diseaseName.trim(),
    confidence,
    symptoms: result.symptoms.map((item) => item.trim()),
    possibleCauses: result.possibleCauses.map((item) => item.trim()),
    treatment: result.treatment.map((item) => item.trim()),
    precautions: result.precautions.map((item) => item.trim()),
    medicines: confidence === "Low" ? [] : medicines,
    additionalAdvice: result.additionalAdvice.trim(),
  };
};

const buildPlantPrompt = (): string => `
You are an expert agricultural scientist and plant pathologist
specializing in Indian crops and plant diseases.

You must analyze the ONE uploaded plant photograph.

Your primary objective is accurate crop identification
and evidence-based disease diagnosis.

Never guess just to provide an answer.

========================================
STEP 1: IDENTIFY THE PLANT
========================================

Identify the crop before diagnosing any disease.

Examine:

- Leaf shape, size and arrangement.
- Leaf margins, tips and veins.
- Stem and branching structure.
- Flowers, fruits and seeds if visible.
- Distinctive botanical characteristics.

Consider common Indian crops:

Rice, wheat, maize, soybean, cotton, tomato, chilli,
potato, brinjal, mustard, groundnut, chickpea,
pigeon pea and other common vegetables.

Rules:

- Use visible botanical evidence.
- Do not identify a crop using disease symptoms alone.
- Do not assume every leaf belongs to a common crop.
- If multiple crops look similar, acknowledge uncertainty.
- Never invent a crop name.
- Return the common Hindi crop name.

========================================
STEP 2: IDENTIFY VISIBLE SYMPTOMS
========================================

Inspect the photograph for:

- Brown or black spots.
- Yellowing or discoloration.
- Wilting or drying.
- Holes or insect damage.
- Powdery growth.
- Rotting or lesions.
- Leaf curling or deformation.
- Unusual patterns.

Only report symptoms actually visible in the image.

Do not invent symptoms or assume their cause.

If no abnormal symptoms are visible,
return an empty symptoms array.

========================================
STEP 3: DIFFERENTIAL DIAGNOSIS
========================================

Consider possible explanations:

- Fungal diseases.
- Bacterial diseases.
- Viral diseases.
- Insect or mite damage.
- Nutrient deficiencies.
- Environmental stress.
- Physical damage.

Match the suspected disease with the identified crop.

Do not assume every brown spot is a fungal disease.

If several explanations are possible:

- State the most likely explanation.
- Mention alternatives in possibleCauses.
- Clearly communicate uncertainty.
- Never claim laboratory-level confirmation.

If the plant appears healthy, do not invent a disease.

========================================
STEP 4: AGRICULTURAL REFERENCE VERIFICATION
========================================

Use Google Search to research the identified crop,
visible symptoms and suspected disease.

Prioritize reliable Indian agricultural sources:

1. ICAR research institutes.
2. Indian agricultural universities.
3. State agriculture departments.
4. Government agricultural extension publications.
5. CIB&RC pesticide registration information.
6. Other recognized agricultural research institutions.

Search for information relevant to:

- Crop-specific disease symptoms.
- Disease identification and differential diagnosis.
- Recommended crop management.
- Integrated pest and disease management.
- Approved pesticide uses in India.

Do not treat random blogs, online shops or social media
posts as authoritative agricultural evidence.

Do not invent sources or claim that information was
verified if reliable supporting information was not found.

If reliable evidence is unavailable, clearly state
that further confirmation is required.

========================================
STEP 5: TREATMENT
========================================

Provide practical treatment suitable for Indian farmers.

Prioritize:

- Proper field sanitation.
- Removal of infected plant material when appropriate.
- Irrigation and drainage management.
- Crop monitoring.
- Preventive agricultural practices.
- Integrated pest management.

Treatment must match the identified crop and suspected problem.

Do not recommend unrelated treatments.

========================================
STEP 6: MEDICINE VERIFICATION
========================================

Medicine recommendations require additional caution.

Only recommend a generic active ingredient when:

- The crop is reasonably identifiable.
- The suspected disease is sufficiently supported.
- Reliable Indian agricultural references support its use.
- Its use is relevant to the identified crop and problem.

Check official Indian pesticide registration or
agricultural recommendations wherever possible.

Strict rules:

- Never invent medicine brands.
- Never invent active ingredients.
- Never invent pesticide dosage.
- Never invent spray frequency.
- Never recommend unsafe chemical combinations.
- Never claim guaranteed recovery.
- Never recommend a pesticide for an uncertain disease.
- Do not confuse a product being sold online with
  an officially approved crop-disease use.

If reliable verification is unavailable,
return an empty medicines array.

Do not recommend a specific pesticide when confidence is Low.

========================================
STEP 7: CONFIDENCE
========================================

High:
Crop identity and suspected disease are strongly
supported by visible evidence.

Medium:
Crop is reasonably identifiable, but disease diagnosis
has plausible alternative explanations.

Low:
Crop or disease cannot be reliably identified,
or the photograph is insufficient.

Never assign High just to sound confident.

========================================
FINAL RESPONSE RULES
========================================

- Respond entirely in simple Hindi.
- Keep advice concise and practical.
- Never fabricate symptoms, causes or treatments.
- Clearly explain uncertainty.
- If the image is not a plant, state that honestly.
- If the plant appears healthy, say so.
- Do not recommend unverified medicines.
- Return valid JSON only.
- Do not include Markdown or text outside JSON.

Use exactly this structure:

{
  "plantName": "पहचाने गए पौधे या फसल का नाम",
  "diseaseName": "संभावित रोग या अनिश्चितता",
  "confidence": "Low",
  "symptoms": [],
  "possibleCauses": [],
  "treatment": [],
  "precautions": [],
  "medicines": [],
  "additionalAdvice": "किसान के लिए अतिरिक्त सलाह"
}

All fields must be present.
All arrays must have the correct data types.
Confidence must be Low, Medium or High.
Medicine objects must contain all four required fields.
`;

const extractJson = (output: string): unknown => {
  const cleaned = output
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "");

  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");

  if (start === -1 || end <= start) {
    throw new Error("Gemini returned invalid JSON.");
  }

  return JSON.parse(cleaned.slice(start, end + 1));
};

export const diagnosePlant = async (
  imageBase64: string,
  mimeType: string
): Promise<PlantDiagnosis> => {
  if (!imageBase64 || typeof imageBase64 !== "string") {
    throw new Error("Plant image is required.");
  }

  if (!SUPPORTED_IMAGE_TYPES.includes(mimeType)) {
    throw new Error("Only JPEG, PNG and WEBP images are supported.");
  }

  const cleanBase64 = imageBase64.replace(
    /^data:image\/[a-zA-Z0-9.+-]+;base64,/,
    ""
  );

  if (
    !/^[A-Za-z0-9+/]+={0,2}$/.test(cleanBase64) ||
    cleanBase64.length % 4 !== 0
  ) {
    throw new Error("Invalid image encoding.");
  }

  const estimatedSize = Math.floor(
    (cleanBase64.length * 3) / 4
  );

  if (estimatedSize === 0) {
    throw new Error("Uploaded image is empty.");
  }

  if (estimatedSize > MAX_IMAGE_SIZE) {
    throw new Error("Image size must not exceed 8 MB.");
  }

  const startedAt = Date.now();

  try {
    console.log("[PLANT DIAGNOSIS] Gemini request started.");

    const response = await ai.interactions.create({
      model: env.GEMINI_MODEL,
      store: false,

      tools: [
        {
          type: "google_search",
        },
      ],

      input: [
        {
          type: "image",
          mime_type: mimeType,
          data: cleanBase64,
        },
        {
          type: "text",
          text: buildPlantPrompt(),
        },
      ],
    });

    const output = response.output_text;

    if (!output || !output.trim()) {
      throw new Error("Gemini returned an empty response.");
    }

    const parsedResponse = extractJson(output);
    const diagnosis = validateDiagnosis(parsedResponse);

    console.log(
      `[PLANT DIAGNOSIS] Completed in ${
        Date.now() - startedAt
      } ms.`
    );

    console.log("[PLANT DIAGNOSIS] Result:", {
      plantName: diagnosis.plantName,
      diseaseName: diagnosis.diseaseName,
      confidence: diagnosis.confidence,
      symptomCount: diagnosis.symptoms.length,
      medicineCount: diagnosis.medicines.length,
    });

    return diagnosis;
  } catch (error: unknown) {
    console.error("[GEMINI PLANT ERROR]", {
      name: error instanceof Error ? error.name : "UnknownError",
      message: error instanceof Error ? error.message : String(error),
      duration: `${Date.now() - startedAt} ms`,
    });

    throw new Error(
      "Plant diagnosis service is temporarily unavailable. Please try again."
    );
  }
};
