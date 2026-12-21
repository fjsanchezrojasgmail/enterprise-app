import { inject } from '@angular/core';
import { EncryptionService } from './encryption.service';


export class TestEncryption {

private encryptionService = inject(EncryptionService);

async testEncryption(): Promise<void> {

  const user = {
    id: '1',
    name: 'Administrador',
    email: 'admin@empresa.com',
    role: 'admin'
  };

  // Generar clave
  const key = await this.encryptionService.generateKey();

  // Cifrar
  const encrypted = await this.encryptionService.encrypt(
    user,
    key
  );

  console.log('Información cifrada:', encrypted);

  // Descifrar
  const decrypted = await this.encryptionService.decrypt(
    encrypted,
    key
  );

  console.log('Información original:', decrypted);
}

}
