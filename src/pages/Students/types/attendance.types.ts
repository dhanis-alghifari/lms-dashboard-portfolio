export interface StudentSession {
  id: string;
  startAt: string;
  endAt: string;
  isRequired: boolean;
  segments: { joinedAt: string; leftAt: string }[];
}

export interface AttendanceMarks {
  attended: boolean;
  missed: boolean;
}
