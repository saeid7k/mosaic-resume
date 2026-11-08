function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

function prependUrlProtocol(url: string): string {
  if (isValidUrl(url)) return url;
  return 'https://' + url;
}

export { isValidUrl, prependUrlProtocol };