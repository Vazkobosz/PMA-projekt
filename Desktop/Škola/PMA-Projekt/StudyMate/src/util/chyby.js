const PREKLADY_CHYB = {
  EMAIL_EXISTS: 'Tento e-mail už existuje.',
  INVALID_EMAIL: 'E-mailová adresa nie je platná.',
  INVALID_PASSWORD: 'Heslo nie je správne.',
  WEAK_PASSWORD: 'Heslo musí mať aspoň 6 znakov.',
  EMAIL_NOT_FOUND: 'Účet s týmto e-mailom neexistuje.',
  INVALID_LOGIN_CREDENTIALS: 'Nesprávny e-mail alebo heslo.',
  USER_DISABLED: 'Tento účet bol deaktivovaný.',
  TOO_MANY_ATTEMPTS_TRY_LATER: 'Príliš veľa pokusov. Skús to neskôr.',
  OPERATION_NOT_ALLOWED: 'Tento spôsob prihlasovania nie je povolený vo Firebase.',
  API_KEY_INVALID: 'Firebase API kľúč nie je platný.',
  PROFIL_NEULOZENY: 'Profil sa nepodarilo uložiť.',
  PROFIL_NENACITANY: 'Profil sa nepodarilo načítať.',
};

export function prelozChybu(chyba) {
  if (!chyba) return 'Nastala neočakávaná chyba.';

  const kod = String(chyba).split(':').pop().trim();

  return PREKLADY_CHYB[kod] ||
    PREKLADY_CHYB[chyba] ||
    'Nastala neočakávaná chyba.';
}