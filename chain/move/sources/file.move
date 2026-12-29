/// A pointer to a file on Walrus. The hash is what makes it trustworthy: whoever serves the bytes,
/// they must match it. The blob id says where to look, and `until` when it must be renewed.
module agents::file;

#[error]
const EHash: vector<u8> = b"A fingerprint must be 32 bytes";
#[error]
const EBlob: vector<u8> = b"A file needs its Walrus id";

public struct File has copy, drop, store {
    /// Walrus blob id, as Walrus itself writes it (little-endian u256).
    blob: u256,
    /// sha-256 of the bytes.
    hash: vector<u8>,
    /// The Walrus epoch in which the file expires.
    until: u32,
}

public fun new(blob: u256, hash: vector<u8>, until: u32): File {
    assert!(hash.length() == 32, EHash);
    assert!(blob != 0, EBlob);
    File { blob, hash, until }
}

public fun none(): File { File { blob: 0, hash: vector[], until: 0 } }
public fun is_none(f: &File): bool { f.blob == 0 }
public fun blob(f: &File): u256 { f.blob }
public fun hash(f: &File): vector<u8> { f.hash }
public fun until(f: &File): u32 { f.until }
public fun same(a: &File, b: &File): bool { a.hash == b.hash && a.blob == b.blob }

/// Walrus was paid for longer. Only the end date moves, never the file.
public(package) fun renew(f: &mut File, until: u32) { if (until > f.until) f.until = until; }
