// Extracts a cropped frame range as JPEGs, then appends it reversed for a seamless ping-pong loop.
// Usage: swift clip.swift <input.mp4> <outDir> <start> <end> <fps> <cropTop> <cropBottom>
import AVFoundation
import AppKit

let a = CommandLine.arguments
let asset = AVURLAsset(url: URL(fileURLWithPath: a[1]))
let outDir = URL(fileURLWithPath: a[2])
let (start, end, fps) = (Double(a[3])!, Double(a[4])!, Double(a[5])!)
let (cropTop, cropBottom) = (Int(a[6])!, Int(a[7])!)
try? FileManager.default.removeItem(at: outDir)
try! FileManager.default.createDirectory(at: outDir, withIntermediateDirectories: true)

let gen = AVAssetImageGenerator(asset: asset)
gen.appliesPreferredTrackTransform = true
gen.requestedTimeToleranceBefore = .zero
gen.requestedTimeToleranceAfter = .zero

var frames: [CGImage] = []
var t = start
while t <= end {
    let cg = try! gen.copyCGImage(at: CMTime(seconds: t, preferredTimescale: 600), actualTime: nil)
    let h = cg.height - cropTop - cropBottom
    frames.append(cg.cropping(to: CGRect(x: 0, y: cropTop, width: cg.width & ~1, height: h & ~1))!)
    t += 1 / fps
}
let sequence = frames + frames.dropFirst().dropLast().reversed()
for (i, cg) in sequence.enumerated() {
    let data = NSBitmapImageRep(cgImage: cg).representation(using: .jpeg, properties: [.compressionFactor: 0.95])!
    try! data.write(to: outDir.appendingPathComponent(String(format: "f_%04d.jpg", i)))
}
print("frames:", sequence.count, "size:", frames[0].width, "x", frames[0].height)
