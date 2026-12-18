export interface AdmissionEnquiryInput {
  parentName: string;
  studentName: string;
  phone: string;
  email: string;
  classInterested: string;
  message?: string;
}

export interface StoredAdmissionEnquiry extends AdmissionEnquiryInput {
  referenceId: string;
  submittedAt: string;
  source: 'localStorage';
}

export interface ContactEnquiryInput {
  name: string;
  phone: string;
  email: string;
  preferredVisitDate?: string;
  purpose: string;
  message: string;
}

export interface StoredContactEnquiry extends ContactEnquiryInput {
  referenceId: string;
  submittedAt: string;
  source: 'localStorage';
}

const ADMISSION_STORAGE_KEY = 'dps_admission_enquiries';
const CONTACT_STORAGE_KEY = 'dps_contact_enquiries';

/**
 * Generates a DPS-XXXXXX uppercase alphanumeric reference ID (e.g., DPS-A7K2M9).
 */
export function generateReferenceId(prefix: 'DPS' | 'DPS-C' = 'DPS'): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i += 1) {
    const index = Math.floor(Math.random() * alphabet.length);
    code += alphabet[index];
  }
  return `${prefix}-${code}`;
}

/**
 * Persists admission enquiries to localStorage now, structured for drop-in Firestore / Cloud Function replacement.
 */
export const enquiryService = {
  async submitAdmissionEnquiry(
    payload: AdmissionEnquiryInput
  ): Promise<StoredAdmissionEnquiry> {
    const record: StoredAdmissionEnquiry = {
      ...payload,
      referenceId: generateReferenceId('DPS'),
      submittedAt: new Date().toISOString(),
      source: 'localStorage',
    };

    try {
      const existing = JSON.parse(
        window.localStorage.getItem(ADMISSION_STORAGE_KEY) || '[]'
      ) as StoredAdmissionEnquiry[];
      existing.unshift(record);
      window.localStorage.setItem(
        ADMISSION_STORAGE_KEY,
        JSON.stringify(existing.slice(0, 25))
      );
    } catch {
      // Ignore storage quota errors in restricted/private browser contexts
    }

    return record;
  },

  async submitContactEnquiry(
    payload: ContactEnquiryInput
  ): Promise<StoredContactEnquiry> {
    const record: StoredContactEnquiry = {
      ...payload,
      referenceId: generateReferenceId('DPS-C'),
      submittedAt: new Date().toISOString(),
      source: 'localStorage',
    };

    try {
      const existing = JSON.parse(
        window.localStorage.getItem(CONTACT_STORAGE_KEY) || '[]'
      ) as StoredContactEnquiry[];
      existing.unshift(record);
      window.localStorage.setItem(
        CONTACT_STORAGE_KEY,
        JSON.stringify(existing.slice(0, 25))
      );
    } catch {
      // Ignore storage quota errors
    }

    return record;
  },

  // Adapter stub for future Firebase Firestore / Cloud Function integration
  async syncWithFirestoreStub(): Promise<{ connected: boolean }> {
    return { connected: false };
  },
};
