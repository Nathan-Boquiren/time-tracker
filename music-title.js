const titleDescriptor = Object.getOwnPropertyDescriptor(Document.prototype, "title");

Object.defineProperty(Document.prototype, "title", {
  configurable: titleDescriptor.configurable,
  enumerable: titleDescriptor.enumerable,
  get: titleDescriptor.get,
  set() {
    titleDescriptor.set.call(this, "YouTube Music");
  },
});

const nativeReplaceState = History.prototype.replaceState;

History.prototype.pushState = function (...args) {
  return Reflect.apply(nativeReplaceState, this, args);
};
