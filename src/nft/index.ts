import { MyNFT } from "./MyNFT";

/**
 * ⚠️ ОБЯЗАТЕЛЬНО для AssemblyScript
 */
export function abort(
  message: string | null,
  fileName: string | null,
  lineNumber: u32,
  columnNumber: u32
): void {
  unreachable();
}

/**
 * 🔹 Entry point OP_NET
 */
export function main(): MyNFT {
  return new MyNFT();
}
