import { KeycloakOptions } from "keycloak-angular";
import { EnvironmentConfig } from "../app/app.config";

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
    } as KeycloakOptions
};
