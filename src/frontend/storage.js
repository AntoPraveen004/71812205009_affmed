export function saveURL(originalUrl, validity, shortcode) {
  let urls = JSON.parse(localStorage.getItem("urls")) || [];
  let code = shortcode || Math.random().toString(36).substring(2, 7);

  if (urls.find((u) => u.code === code)) {
    return { success: false, message: "Shortcode already exists!" };
  }

  let expiry = new Date();
  expiry.setMinutes(expiry.getMinutes() + (validity || 30));

  let newEntry = {
    code,
    originalUrl,
    createdAt: new Date().toISOString(),
    expiresAt: expiry.toISOString(),
    clicks: 0,
  };

  urls.push(newEntry);
  localStorage.setItem("urls", JSON.stringify(urls));

  return { success: true, data: newEntry };
}

export function getURLs() {
  return JSON.parse(localStorage.getItem("urls")) || [];
}

export function logClick(code) {
  let urls = getURLs();
  let entry = urls.find((u) => u.code === code);
  if (entry) {
    entry.clicks += 1;
    localStorage.setItem("urls", JSON.stringify(urls));
  }
}
