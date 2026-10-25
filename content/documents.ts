/**
 * The documents an applicant uploads (PRD 6.2, Step 6), as typed content.
 *
 * Lives here, not inside a page, so /admissions can list the requirements and
 * the Step 6 upload UI (T10) can enforce the same formats and size limits from
 * one source. Sizes are the post-compression maxima the PRD specifies.
 */

export interface DocumentRequirement {
  /** Human label shown to the applicant. */
  readonly label: string;
  readonly required: boolean;
  /** Accepted file formats, in the order the PRD lists them. */
  readonly formats: readonly string[];
  /** Human-readable maximum size, e.g. "5 MB". */
  readonly maxSize: string;
  /** Optional guidance shown under the field. */
  readonly note?: string;
}

export const DOCUMENT_REQUIREMENTS: readonly DocumentRequirement[] = [
  {
    label: "Passport photograph",
    required: true,
    formats: ["JPG", "PNG"],
    maxSize: "2 MB after compression",
    note: "Compressed in your browser and previewed in a 3:4 frame before upload. A HEIC photo from an iPhone is converted to JPEG automatically.",
  },
  {
    label: "Highest qualification certificate or statement of result",
    required: true,
    formats: ["PDF", "JPG", "PNG"],
    maxSize: "5 MB",
    note: "A clear phone photo is fine.",
  },
  {
    label: "CV",
    required: false,
    formats: ["PDF", "DOC", "DOCX"],
    maxSize: "5 MB",
  },
  {
    label: "Letter of recommendation",
    required: false,
    formats: ["PDF", "JPG", "PNG"],
    maxSize: "5 MB",
  },
  {
    label: "Other supporting document",
    required: false,
    formats: ["PDF", "JPG", "PNG"],
    maxSize: "5 MB",
  },
];
