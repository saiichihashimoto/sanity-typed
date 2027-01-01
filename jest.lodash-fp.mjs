// Native ESM can't import names from lodash/fp: it's CommonJS without statically detectable exports
import fp from "lodash/fp.js";

export const { bindAll, flow, identity, isPlainObject, omit, pick, reduce } =
  fp;
