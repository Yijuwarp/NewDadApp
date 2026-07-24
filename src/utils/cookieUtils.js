// Cookie utility functions for browser persistence

export function setCookie(name, value, days = 365) {
  try {
    const expires = new Date(Date.now() + days * 86400000).toUTCString();
    const serialized = encodeURIComponent(JSON.stringify(value));
    document.cookie = `${name}=${serialized}; expires=${expires}; path=/; SameSite=Lax`;
  } catch (err) {
    console.error('Error writing cookie:', err);
  }
}

export function getCookie(name) {
  try {
    const nameEQ = name + '=';
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i].trim();
      if (c.indexOf(nameEQ) === 0) {
        const raw = c.substring(nameEQ.length);
        return JSON.parse(decodeURIComponent(raw));
      }
    }
  } catch (err) {
    console.error('Error reading cookie:', err);
  }
  return null;
}

export function eraseCookie(name) {
  document.cookie = `${name}=; Max-Age=-99999999; path=/;`;
}
