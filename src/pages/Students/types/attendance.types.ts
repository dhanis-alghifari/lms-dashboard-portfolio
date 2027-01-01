export interface StudentSession {
  id: string;
  startAt: string;
  endAt: string;
  isRequired: boolean;
  /** One entry per stay in the meeting. Empty when the student never joined. */
  segments: { joinedAt: string; leftAt: string }[];
}

export interface AttendanceMarks {
  attended: boolean;
  missed: boolean;
}
