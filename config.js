// Ustawienia panelu w przeglądarce (CloudKit). Klucz API jest jawny w kodzie strony — to normalne:
// w CloudKit Dashboard ogranicz go do adresu tej strony (Allowed Origins), a nie da się go użyć gdzie indziej.
window.PANEL_CONFIG = {
  container: 'iCloud.pl.andruszkiewicz.trening',
  environment: 'production',   // do testów z kompilacji z Xcode: 'development'
  apiToken: 'd09947b4fe5196b76386bba94627b10bc21dd51a2cc4eb6a8f8294a65d5026e2'                 // wklej klucz API (Web) z CloudKit Dashboard
};
