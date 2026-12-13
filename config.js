// Ustawienia panelu w przeglądarce (CloudKit). Klucz API jest jawny w kodzie strony — to normalne:
// w CloudKit Dashboard ogranicz go do adresu tej strony (Allowed Origins), a nie da się go użyć gdzie indziej.
window.PANEL_CONFIG = {
  container: 'iCloud.pl.andruszkiewicz.trening',
  environment: 'development',   // do testów z kompilacji z Xcode: 'development'
  apiToken: '0ccf85dca5e44bdf50a65c562ce72a98096e9299b9ed668bc30b07e6864199c3'                 // wklej klucz API (Web) z CloudKit Dashboard
};
