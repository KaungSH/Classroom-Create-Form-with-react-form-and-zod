export const MARK_VISIBILITY_VALUES = [
  'ALLHIDDEN', 'ALLSHOWN', 'TOTALHIDDEN', 'TOTALSHOWN',
] as const;

export type MarkVisibility = (typeof MARK_VISIBILITY_VALUES)[number];

export interface ClassroomCreateResponse {
  classroomId?: string
  teacherCode: string;
  studentCode?: string;
}


