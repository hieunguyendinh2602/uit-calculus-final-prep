import { MODULES_PART_1 } from './modules_part1';
import { MODULES_PART_2 } from './modules_part2';
import type { StudyModule } from '../types/study';

export const STUDY_MODULES: StudyModule[] = [...MODULES_PART_1, ...MODULES_PART_2];
