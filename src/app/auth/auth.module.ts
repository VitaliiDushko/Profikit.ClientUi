// import { APP_INITIALIZER, NgModule } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { KeycloakAngularModule, KeycloakService } from 'keycloak-angular';
// import { environment } from '../../environments/environment';

// function initializeKeycloak(keycloak: KeycloakService) {
//   return () =>
//     keycloak.init({
//       config: {
//         realm: 'main-realm',
//         url: 'https://auth.dev.profikit.com',
//         clientId: 'profikit-clientui',
//       },
//       initOptions: {
//         onLoad: 'check-sso',
//         silentCheckSsoRedirectUri:
//           window.location.origin + '/assets/silent-check-sso.html'
//       }
//     });
// }

// @NgModule({
//   declarations: [],
//   imports: [
//     KeycloakAngularModule
//   ],
//   providers: [
//     {
//       provide: APP_INITIALIZER,
//       useFactory: initializeKeycloak,
//       multi: true,
//       deps: [KeycloakService],
//     },
//   ],
// })
// export class AuthModule { }
