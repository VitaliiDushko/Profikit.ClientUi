import { KeycloakOptions } from "keycloak-angular";
import { EnvironmentConfig } from "../app/app.config";
import { ProfikitUrls } from "../app/models/profikit-urls.model";

export const environment: EnvironmentConfig = {
    production: false,
    auth: {
        config: {
            url: 'https://auth.dev.profikit.com/auth',
            realm: 'main-realm',
            clientId: 'profikit-clientui',
        },
        initOptions: {
            onLoad: 'login-required',
            checkLoginIframe: false
        }
    } as KeycloakOptions,
    urls: {
        getProducts: '/api/v1/products',
        getCompetitorsProductsList: '/api/v1/products/competitors-products-list'
    } as ProfikitUrls
};
