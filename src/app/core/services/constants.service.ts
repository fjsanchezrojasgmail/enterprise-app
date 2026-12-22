
import constants from "../../../assets/constants/constants.json";


/**
 * import { ConstantsService } from "./application/services/ConstantsService";

const appName = ConstantsService.getAppName();

console.log(appName);

const apiConfig = ConstantsService.get("api");

console.log(apiConfig.baseUrl);
console.log(apiConfig.timeout);


Al importar el JSON directamente, las constantes quedan incorporadas en el proceso de compilación o ejecución, dependiendo de cómo ejecutes TypeScript.

Esto significa que:
- No necesitas realizar llamadas HTTP para leerlas.
- No necesitas utilizar fs para acceder al fichero.
- No necesitas instanciar el servicio.
- Si modificas el JSON mientras la aplicación está ejecutándose, no se recargará automáticamente.


 */

export interface ApplicationConstants {
  app: {
    name: string;
    version: string;
    environment: string;
  };
  api: {
    baseUrl: string;
    timeout: number;
  };
  storage: {
    patient: string;
    audit: string;
  };
  fhir: {
    version: string;
    patientResource: string;
    practitionerResource: string;
    auditResource: string;
  };
  audit: {
    enabled: boolean;
    system: string;
    source: string;
  };
}

export class ConstantsService {
  private static readonly configuration: ApplicationConstants =
    constants as ApplicationConstants;

  /**
   * Devuelve toda la configuración.
   */
  static getAll(): ApplicationConstants {
    return this.configuration;
  }

  /**
   * Devuelve la configuración de una sección.
   */
  static get<K extends keyof ApplicationConstants>(
    section: K
  ): ApplicationConstants[K] {
    return this.configuration[section];
  }

  /**
   * Devuelve el nombre de la aplicación.
   */
  static getAppName(): string {
    return this.configuration.app.name;
  }

  /**
   * Devuelve la URL base de la API.
   */
  static getApiBaseUrl(): string {
    return this.configuration.api.baseUrl;
  }

  /**
   * Indica si la auditoría está habilitada.
   */
  static isAuditEnabled(): boolean {
    return this.configuration.audit.enabled;
  }
}
