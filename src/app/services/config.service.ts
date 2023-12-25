import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { ProfikitUrls } from '../models/profikit-urls.model';
import { EnvironmentConfig } from '../app.config';

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  private config: EnvironmentConfig;

  constructor() {
    this.config = { ...environment };
  }

  // getConfig(key: string): EnvironmentConfig {
  //   return this.config[key];
  // }

  // setConfig(key: string, value: any): void {
  //   this.config[key] = value;
  // }

  getUrls(): ProfikitUrls {
    return this.config.urls;
  }

}