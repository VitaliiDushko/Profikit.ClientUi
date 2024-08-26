import { ProfikitProfile } from './profile.model';
import { ProfikitTariff } from './tariff.model';

export interface AssignInitialTariff {
  tariff: ProfikitTariff;
  profile: ProfikitProfile;
}
