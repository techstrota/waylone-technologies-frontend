import '@testing-library/jest-dom';

if (typeof window !== 'undefined') {
  window.scrollTo = jest.fn();

  if (!window.IntersectionObserver) {
    window.IntersectionObserver = class IntersectionObserver {
      constructor(callback) {
        this.callback = callback;
      }
      observe() {
        return null;
      }
      unobserve() {
        return null;
      }
      disconnect() {
        return null;
      }
    };
  }
}
