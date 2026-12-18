
export function fetchUrl<T>(url: string, method: string = 'GET'): Promise<T> {
  return fetch(url, {'method': method})
    .then((response: Response) => {
      if (response.ok) {
        return response.json();
      }
    });
}
