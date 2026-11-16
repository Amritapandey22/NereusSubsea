// Extracts frames at the given seconds. Usage: swift frames.swift <video> <outDir> <prefix> <t1> [t2 ...]
import AVFoundation
import AppKit

let a = CommandLine.arguments
let asset = AVURLAsset(url: URL(fileURLWithPath: a[1]))
let outDir = a[2]
let prefix = a[3]
try? FileManager.default.createDirectory(atPath: outDir, withIntermediateDirectories: true)
print("duration:", CMTimeGetSeconds(asset.duration))
let gen = AVAssetImageGenerator(asset: asset)
gen.appliesPreferredTrackTransform = true
gen.maximumSize = CGSize(width: 1200, height: 1200)
gen.requestedTimeToleranceBefore = .zero
gen.requestedTimeToleranceAfter = .zero
for s in a.dropFirst(4) {
    guard let cg = try? gen.copyCGImage(at: CMTime(seconds: Double(s)!, preferredTimescale: 600), actualTime: nil) else { continue }
    let d = NSBitmapImageRep(cgImage: cg).representation(using: .jpeg, properties: [.compressionFactor: 0.8])!
    try! d.write(to: URL(fileURLWithPath: "\(outDir)/\(prefix)_\(s).jpg"))
}
