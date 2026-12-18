export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export async function fetchUrl<T>(url: string, method = 'GET'): Promise<T> {
  const response = await fetch(url, { method })
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${url}`)
  }
  return response.json()
}
