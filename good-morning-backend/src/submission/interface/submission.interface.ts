export interface SubmissionQueryResult {
  id: number;
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
  isDeleted: boolean;
  createdAt: Date | string;
  updatedAt: Date | string;
}
