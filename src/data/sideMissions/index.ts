import { SideMission } from '@/types/story';
import { CAREER_SIDE_MISSIONS } from './sideMissionsCareer';
import { SOCIAL_SIDE_MISSIONS } from './sideMissionsSocial';
import { FAMILY_SIDE_MISSIONS } from './sideMissionsFamily';
import { MYSTERY_SIDE_MISSIONS } from './sideMissionsMystery';

export const ALL_SIDE_MISSIONS: SideMission[] = [
  ...CAREER_SIDE_MISSIONS,
  ...SOCIAL_SIDE_MISSIONS,
  ...FAMILY_SIDE_MISSIONS,
  ...MYSTERY_SIDE_MISSIONS,
];

export const SIDE_MISSION_MAP: Record<string, SideMission> = Object.fromEntries(
  ALL_SIDE_MISSIONS.map((mission) => [mission.id, mission])
);

export {
  CAREER_SIDE_MISSIONS,
  SOCIAL_SIDE_MISSIONS,
  FAMILY_SIDE_MISSIONS,
  MYSTERY_SIDE_MISSIONS,
};
