
import { Injectable } from '@angular/core';

export interface EncryptedData {
  version: number;
  iv: string;
  data: string;
}

@Injectable({
  providedIn: 'root'
})
export class EncryptionService {

  private readonly algorithm = 'AES-GCM';
  private readonly keyLength = 256;

  /**
   * Genera una clave AES-GCM de 256 bits.
   * La clave no se guarda en el navegador.
   */
  async generateKey(): Promise<CryptoKey> {
    return crypto.subtle.generateKey(
      {
        name: this.algorithm,
        length: this.keyLength
      },
      false,
      ['encrypt', 'decrypt']
    );
  }

  /**
   * Cifra cualquier objeto o dato serializable.
   */
  async encrypt<T>(
    value: T,
    key: CryptoKey
  ): Promise<EncryptedData> {

    const iv = crypto.getRandomValues(
      new Uint8Array(12)
    );

    const encodedData = new TextEncoder().encode(
      JSON.stringify(value)
    );

    const encryptedBuffer = await crypto.subtle.encrypt(
      {
        name: this.algorithm,
        iv
      },
      key,
      encodedData
    );

    return {
      version: 1,
      iv: this.arrayBufferToBase64(iv.buffer),
      data: this.arrayBufferToBase64(encryptedBuffer)
    };
  }

  /**
   * Descifra la información previamente cifrada.
   */
  async decrypt<T>(
    encrypted: EncryptedData,
    key: CryptoKey
  ): Promise<T> {

    if (encrypted.version !== 1) {
      throw new Error('Versión de cifrado no compatible.');
    }

    const iv = this.base64ToArrayBuffer(encrypted.iv);
    const data = this.base64ToArrayBuffer(encrypted.data);

    const decryptedBuffer = await crypto.subtle.decrypt(
      {
        name: this.algorithm,
        iv: new Uint8Array(iv)
      },
      key,
      data
    );

    const decodedData = new TextDecoder().decode(
      decryptedBuffer
    );

    return JSON.parse(decodedData) as T;
  }

  private arrayBufferToBase64(buffer: ArrayBuffer): string {
    const bytes = new Uint8Array(buffer);
    let binary = '';

    bytes.forEach(byte => {
      binary += String.fromCharCode(byte);
    });

    return btoa(binary);
  }

  private base64ToArrayBuffer(base64: string): ArrayBuffer {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);

    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }

    return bytes.buffer;
  }
}
