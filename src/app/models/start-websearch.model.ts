export interface StartWebSearchModel {
  countryId: string; // Using string for Guid
  maxCompetitors: number;
  isPriorityDomainsOnly: boolean;
  priorityList: string[];
  productsIds: string[] | undefined;
  forWholeProfile: boolean;
}
