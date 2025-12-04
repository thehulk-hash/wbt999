import { decompress } from "lz4js";
import { unpack } from "msgpackr";

export const decodeBinary = (buffer) => {
  try {
    const view = new Uint8Array(buffer);
    if (view.length === 0) return null;

    const flag = view[0];
    const payload = view.slice(1);

    if (flag === 1) {
      // Compressed
      return unpack(decompress(payload));
    } else {
      // Raw msgpack
      return unpack(payload);
    }
  } catch (err) {
    console.error("Binary decode failed:", err);
    return null;
  }
};