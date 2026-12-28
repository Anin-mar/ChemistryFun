import { merdeka } from './merdeka';
import { stubCurriculum } from './stubs';
import type { Curriculum, CurriculumId } from './schema';
export const curricula:Record<CurriculumId,Curriculum>={merdeka,ap:stubCurriculum('ap'),ib:stubCurriculum('ib'),cambridge:stubCurriculum('cambridge')};
export * from './schema';
