export const environment = {
  production: false,

  keycloak: {
    url: 'http://localhost:8080',
    realm: 'mi-realm',
    clientId: 'mi-aplicacion-angular'
  }
};


/**
 * Sustituye esos valores por los de tu instalación.

En la consola de administración de Keycloak tendrás que crear un cliente para Angular con estas características:
- Client type: OpenID Connect.
- Client authentication: desactivado (cliente público).
- Standard flow: activado.
- PKCE: S256.
- Valid redirect URIs: la URL de tu aplicación, por ejemplo http://localhost:4200/*.
- Web origins: el origen de tu aplicación, por ejemplo http://localhost:4200.
No introduzcas un client secret en Angular: cualquier secreto incluido en el código del navegador puede ser extraído.
 */
