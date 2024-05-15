import { KeycloakOptions } from 'keycloak-angular';
import { EnvironmentConfig } from '../app/app.config';
import { ProfikitUrls } from '../app/models/profikit-urls.model';

export const environment: EnvironmentConfig = {
  production: true,
  auth: {
    config: {
      url: 'https://auth.dev.profikit.com',
      realm: 'main-realm',
      clientId: 'profikit-clientui',
    },
    initOptions: {
      onLoad: 'check-sso',
      silentCheckSsoRedirectUri:
        window.location.origin + '/assets/silent-check-sso.html',
    },
  } as KeycloakOptions,
  urls: {
    getProducts: '/api/v1/products',
    removeProducts: '/api/v1/products',
    getCompetitorsProductsList: '/api/v1/products/competitors-products-list',
    addLinks: '/api/v1/links',
    addCompetitorLinks: '/api/v1/links/competitor-links',
    scrapeAndParseLink: '/api/v1/links/scrape-and-parse',
    getUserProfiles: '/api/v1/user/profiles',
    getCategories: '/api/v1/categories',
    getBrands: '/api/v1/brands',
    removeCategories: '/api/v1/categories',
    removeBrands: '/api/v1/brands',
  } as ProfikitUrls,
};
