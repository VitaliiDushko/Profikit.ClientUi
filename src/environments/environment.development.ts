import { KeycloakOptions } from 'keycloak-angular';
import { EnvironmentConfig } from '../app/app.config';
import { ProfikitUrls } from '../app/models/profikit-urls.model';

export const environment: EnvironmentConfig = {
  version: 'placeholder',
  production: false,
  auth: {
    config: {
      realm: 'main-realm',
      url: 'https://auth.dev.profikit.com',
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
    getProductById: '/api/v1/products/',
    getReducedProducts: '/api/v1/products/reduced',
    assignProductsToCategory: '/api/v1/assign-to-category',
    assignProductsToBrand: '/api/v1/assign-to-brand',
    removeProducts: '/api/v1/products',
    removeProduct: '/api/v1/products/',
    removeProductLink: '/api/v1/products/product-link/',
    getCompetitorsProductsList: '/api/v1/products/competitors-products-list',
    addLinks: '/api/v1/links',
    addCompetitorLinks: '/api/v1/links/competitor-links',
    scrapeAndParseLink: '/api/v1/links/scrape-and-parse',
    getUserProfiles: '/api/v1/user/profiles',
    getUserTariff: '/api/v1/user/tariff',
    assignInitialTariff: '/api/v1/user/tariff/assign-initial',
    createUserProfile: '/api/v1/user/profiles',
    getCategories: '/api/v1/categories',
    addCategory: '/api/v1/categories',
    deleteCategory: '/api/v1/categories',
    addBrands: '/api/v1/brands',
    getBrands: '/api/v1/brands',
    deleteBrand: '/api/v1/brands',
    getStores: '/api/v1/shops/stores',
    addMyStore: '/api/v1/shops/stores',
    removeMyStore: '/api/v1/shops/stores',
    removeCompetitor: '/api/v1/shops/competitors',
    updateMyStore: '/api/v1/shops/stores',
    updateCompetitor: '/api/v1/shops/competitors',
    getCompetitors: '/api/v1/shops/competitors',
    addCompetitor: '/api/v1/shops/competitors',
    getSettings: '/api/v1/settings/search-config',
    startWebSearch: '/api/v1/web-search',
  } as ProfikitUrls,
};
