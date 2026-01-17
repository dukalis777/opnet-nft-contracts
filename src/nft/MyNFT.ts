import { OP721 } from "@btc-vision/btc-runtime/runtime/contracts/OP721";
import { Address } from "@btc-vision/btc-runtime/runtime/types";
import { u256 } from "@btc-vision/as-bignum/assembly";

export class MyNFT extends OP721 {

  constructor() {
    super();

    // Авто-минт 1 NFT деплоеру
    this._mint(this.owner, u256.fromU32(1));
  }

  // Публичный минт
  public mint(to: Address, amount: u256): void {
    this._mint(to, amount);
  }
}
