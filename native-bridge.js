import { Capacitor } from '@capacitor/core';
import { Printer } from '@capgo/capacitor-printer';

// Pont entre l'interface NOTESTAT et les fonctions natives Android.
window.NOTESTAT_NATIVE = {
  isNative: Capacitor.isNativePlatform(),
  async printWebView(name = 'NOTESTAT') {
    return Printer.printWebView({ name });
  },
  async printHtml(html, name = 'NOTESTAT') {
    return Printer.printHtml({ html, name });
  }
};
