export interface StartWebSearchModel {
  countryId: string; // Using string for Guid
  maxCompetitors: number;
  addOnlyIfInThePriorityList: boolean;
  priorityList: string[];
}
