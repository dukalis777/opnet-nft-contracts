import { Blockchain, SignatureType } from "opnet-runtime"

let owner: Address
let currentMessage: string
let counter: u32 = 0

export function init(): void {
    owner = Blockchain.sender()
    currentMessage = "Initial message"
}

export function setMessage(newMessage: string): void {
    assert(Blockchain.sender() == owner, "Not owner")

    counter += 1
    currentMessage = newMessage
}

export function setMessageWithSignature(
    message: Uint8Array,
    signature: Uint8Array,
    pubkey: Uint8Array
): void {

    const valid = Blockchain.verifySignature(
        message,
        signature,
        pubkey,
        SignatureType.ECDSA
    )

    assert(valid, "Invalid signature")

    counter += 1
    currentMessage = String.UTF8.decode(message)
}

export function getMessage(): string {
    return currentMessage
}
