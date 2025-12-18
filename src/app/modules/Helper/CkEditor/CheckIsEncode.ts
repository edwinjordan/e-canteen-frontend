export const isEncoded = (value: string) => {
    try {
      return btoa(atob(value)) === value;
    } catch (err) {
      return false;
    }
}