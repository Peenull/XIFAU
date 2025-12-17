export function waitMe(milliSeconds) {
  return new Promise((resolve) => setTimeout(resolve, milliSeconds));
}
