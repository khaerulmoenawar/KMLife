import { Language, LocalizedText } from '@/types/story';
import { LifeState } from './types';

/**
 * Single source of truth for real-world age gating and prerequisite checks
 * across all 5 sandbox tabs, event filters, and store transaction guards.
 */
export const AGE_GATES = {
  TODDLER_MAX: 5,
  SCHOOL_MIN: 6,
  PIGGY_BANK_MIN: 6,
  PET_ADOPT_MIN: 8,
  WEEKLY_SCHEDULE_MIN: 12,
  HIGH_SCHOOL_MIN: 15,
  STUDENT_HUSTLE_MIN: 15,
  TEEN_DATING_MIN: 15,
  GADGETS_MIN: 15,
  SOCIAL_MEDIA_MIN: 15,
  SIM_C_MIN: 17,
  MOTORCYCLE_MIN: 17,
  ADULT_MIN: 18,
  CAREER_MIN: 18,
  BUSINESS_MIN: 18,
  SHADY_MIN: 18,
  INVESTMENTS_MIN: 18,
  CAR_MIN: 18,
  SIM_A_MIN: 18,
  PROPERTY_MIN: 18,
  KPR_MIN: 18,
  LOANS_MIN: 18,
  PRO_CERT_MIN: 18,
  MARRIAGE_MIN: 18,
  PARENTHOOD_MIN: 18,
  INSURANCE_CONTROL_MIN: 18,
  RETIREMENT_MIN: 58,
} as const;

export type AgeBracket = 'toddler' | 'child' | 'teen' | 'adult' | 'senior';

export function getAgeBracket(age: number): AgeBracket {
  if (age <= AGE_GATES.TODDLER_MAX) return 'toddler';
  if (age < AGE_GATES.HIGH_SCHOOL_MIN) return 'child';
  if (age < AGE_GATES.ADULT_MIN) return 'teen';
  if (age < AGE_GATES.RETIREMENT_MIN) return 'adult';
  return 'senior';
}

export interface AgeGateStatus {
  bracket: AgeBracket;
  isToddler: boolean;
  isChild: boolean;
  isTeen: boolean;
  isAdult: boolean;
  canSchool: boolean;
  canPiggyBank: boolean;
  canAdoptPet: boolean;
  canWeeklySchedule: boolean;
  canStudentHustle: boolean;
  canTeenDating: boolean;
  canAdultMarriage: boolean;
  canFullCareer: boolean;
  canBusiness: boolean;
  canShadyShortcuts: boolean;
  canInvest: boolean;
  canBuyGadget: boolean;
  canBuyMotorcycle: boolean;
  canBuyCar: boolean;
  canBuyProperty: boolean;
  canUseLoans: boolean;
  canTakeSimC: boolean;
  canTakeSimA: boolean;
  canTakeProCert: boolean;
  canControlInsurance: boolean;
  canUseSocialMedia: boolean;
  canAdultSports: boolean;
  canTravelAlone: boolean;
}

export function getAgeGateStatus(age: number): AgeGateStatus {
  const bracket = getAgeBracket(age);
  return {
    bracket,
    isToddler: age <= AGE_GATES.TODDLER_MAX,
    isChild: age >= AGE_GATES.SCHOOL_MIN && age < AGE_GATES.HIGH_SCHOOL_MIN,
    isTeen: age >= AGE_GATES.HIGH_SCHOOL_MIN && age < AGE_GATES.ADULT_MIN,
    isAdult: age >= AGE_GATES.ADULT_MIN,
    canSchool: age >= AGE_GATES.SCHOOL_MIN,
    canPiggyBank: age >= AGE_GATES.PIGGY_BANK_MIN,
    canAdoptPet: age >= AGE_GATES.PET_ADOPT_MIN,
    canWeeklySchedule: age >= AGE_GATES.WEEKLY_SCHEDULE_MIN,
    canStudentHustle: age >= AGE_GATES.STUDENT_HUSTLE_MIN,
    canTeenDating: age >= AGE_GATES.TEEN_DATING_MIN,
    canAdultMarriage: age >= AGE_GATES.MARRIAGE_MIN,
    canFullCareer: age >= AGE_GATES.CAREER_MIN,
    canBusiness: age >= AGE_GATES.BUSINESS_MIN,
    canShadyShortcuts: age >= AGE_GATES.SHADY_MIN,
    canInvest: age >= AGE_GATES.INVESTMENTS_MIN,
    canBuyGadget: age >= AGE_GATES.GADGETS_MIN,
    canBuyMotorcycle: age >= AGE_GATES.MOTORCYCLE_MIN,
    canBuyCar: age >= AGE_GATES.CAR_MIN,
    canBuyProperty: age >= AGE_GATES.PROPERTY_MIN,
    canUseLoans: age >= AGE_GATES.LOANS_MIN,
    canTakeSimC: age >= AGE_GATES.SIM_C_MIN,
    canTakeSimA: age >= AGE_GATES.SIM_A_MIN,
    canTakeProCert: age >= AGE_GATES.PRO_CERT_MIN,
    canControlInsurance: age >= AGE_GATES.INSURANCE_CONTROL_MIN,
    canUseSocialMedia: age >= AGE_GATES.SOCIAL_MEDIA_MIN,
    canAdultSports: age >= AGE_GATES.HIGH_SCHOOL_MIN,
    canTravelAlone: age >= AGE_GATES.ADULT_MIN,
  };
}

export function unlockBadgeText(minAge: number, lang: Language): string {
  return lang === 'id' ? `Terbuka di Usia ${minAge}` : `Unlocks at Age ${minAge}`;
}

export function insufficientFundsText(lang: Language): string {
  return lang === 'id' ? 'Saldo tidak cukup' : 'Insufficient funds';
}

/**
 * Specialist career tracks that require matching university majors for real-world coherence.
 */
export const SPECIALIST_CAREER_MAJORS: Record<string, { allowedMajors: string[]; label: LocalizedText }> = {
  lawyer: {
    allowedMajors: ['law'],
    label: { id: 'Ilmu Hukum (S.H.)', en: 'Law (LL.B.)' },
  },
  accountant: {
    allowedMajors: ['business'],
    label: { id: 'Manajemen & Akuntansi (S.E.)', en: 'Business & Accounting' },
  },
  psychologist: {
    allowedMajors: ['psychology'],
    label: { id: 'Psikologi (S.Psi.)', en: 'Psychology' },
  },
  architect: {
    allowedMajors: ['design', 'engineering'],
    label: { id: 'Desain / Arsitektur / Teknik', en: 'Design / Architecture / Engineering' },
  },
  pharmacist: {
    allowedMajors: ['medicine'],
    label: { id: 'Kedokteran Gigi & Farmasi', en: 'Dentistry & Pharmacy' },
  },
  dentist: {
    allowedMajors: ['medicine'],
    label: { id: 'Kedokteran Gigi & Farmasi (drg.)', en: 'Dentistry & Pharmacy' },
  },
};

export function checkCareerMajorMatch(
  life: LifeState,
  trackId: string
): { ok: boolean; requiredMajorLabel?: LocalizedText } {
  const spec = SPECIALIST_CAREER_MAJORS[trackId];
  if (!spec) return { ok: true };
  if (life.education.tier !== 's1' && life.education.tier !== 's2') {
    return { ok: false, requiredMajorLabel: spec.label };
  }
  if (!life.education.majorId || !spec.allowedMajors.includes(life.education.majorId)) {
    return { ok: false, requiredMajorLabel: spec.label };
  }
  return { ok: true };
}

export function checkCareerExtraPrereq(
  life: LifeState,
  trackId: string
): { ok: boolean; reason?: LocalizedText } {
  if (trackId === 'ojol') {
    if (!life.licenses.simC && !life.licenses.simA) {
      return {
        ok: false,
        reason: { id: 'Wajib punya SIM C atau SIM A dulu.', en: 'Requires SIM C or SIM A license first.' },
      };
    }
    if (life.vehicles.length === 0) {
      return {
        ok: false,
        reason: { id: 'Wajib punya motor atau mobil di tab Aset dulu.', en: 'Requires owning a motorcycle or car first.' },
      };
    }
  }
  return { ok: true };
}
