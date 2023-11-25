import { KeycloakOptions } from "keycloak-angular";
import { EnvironmentConfig } from "../app/app.config";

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
              window.location.origin + '/assets/silent-check-sso.html'
        }
    } as KeycloakOptions
};


