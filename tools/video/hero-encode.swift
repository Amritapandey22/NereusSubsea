// Hero clip pipeline: removes the generator's semi-transparent white sparkle by reversing its alpha blend,
// then Lanczos-scales, lightly sharpens and encodes (H.264 or HEVC), video only.
//
//   swift hero-encode.swift alpha <in.mp4> <alpha.bin> <x> <y> <size> <t1> [t2 ...]
//       Estimates the sparkle's alpha map inside the square (x, y, size) from frames with a smooth
//       background: the background is a plane fitted to the square's border ring.
//   swift hero-encode.swift encode <in.mp4> <out.mp4> <alpha.bin> <x> <y> <size> <outW> <outH> <h264|hevc> <bitrate>
//
// Coordinates are source pixels from the top-left.
import AVFoundation
import CoreImage

let a = CommandLine.arguments

func reader(_ path: String) -> (AVAssetReader, AVAssetReaderTrackOutput, AVAssetTrack) {
    let asset = AVURLAsset(url: URL(fileURLWithPath: path))
    let track = asset.tracks(withMediaType: .video)[0]
    let r = try! AVAssetReader(asset: asset)
    let out = AVAssetReaderTrackOutput(track: track, outputSettings: [
        kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
    ])
    out.alwaysCopiesSampleData = false
    r.add(out)
    return (r, out, track)
}

// Calls body(base, bytesPerRow) with the locked BGRA buffer.
func withPixels(_ pb: CVPixelBuffer, _ body: (UnsafeMutablePointer<UInt8>, Int) -> Void) {
    CVPixelBufferLockBaseAddress(pb, [])
    body(CVPixelBufferGetBaseAddress(pb)!.assumingMemoryBound(to: UInt8.self), CVPixelBufferGetBytesPerRow(pb))
    CVPixelBufferUnlockBaseAddress(pb, [])
}

if a[1] == "alpha" {
    let (x0, y0, n) = (Int(a[4])!, Int(a[5])!, Int(a[6])!)
    let times = a.dropFirst(7).map { Double($0)! }
    var sum = [Double](repeating: 0, count: n * n)
    var used = 0
    let (r, out, _) = reader(a[2])
    r.startReading()
    var next = 0
    while next < times.count, let sample = out.copyNextSampleBuffer() {
        let t = CMTimeGetSeconds(CMSampleBufferGetPresentationTimeStamp(sample))
        guard t >= times[next] - 0.02, let pb = CMSampleBufferGetImageBuffer(sample) else { continue }
        next += 1
        withPixels(pb) { base, bpr in
            // Least-squares plane per channel over the border ring: v = c0 + c1*u + c2*w.
            for ch in 0..<3 {
                var ata = [[Double]](repeating: [0, 0, 0], count: 3), atb = [0.0, 0.0, 0.0]
                for j in 0..<n { for i in 0..<n where i < 3 || j < 3 || i >= n - 3 || j >= n - 3 {
                    let v = Double(base[(y0 + j) * bpr + (x0 + i) * 4 + ch])
                    let row = [1.0, Double(i), Double(j)]
                    for p in 0..<3 { atb[p] += row[p] * v; for q in 0..<3 { ata[p][q] += row[p] * row[q] } }
                } }
                // Solve 3x3 by Cramer's rule.
                func det(_ m: [[Double]]) -> Double {
                    m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0])
                        + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
                }
                let d = det(ata)
                var c = [0.0, 0.0, 0.0]
                for k in 0..<3 { var m = ata; for p in 0..<3 { m[p][k] = atb[p] }; c[k] = det(m) / d }
                for j in 0..<n { for i in 0..<n {
                    let bg = c[0] + c[1] * Double(i) + c[2] * Double(j)
                    let o = Double(base[(y0 + j) * bpr + (x0 + i) * 4 + ch])
                    sum[j * n + i] += max(0, min(1, (o - bg) / max(1, 255 - bg)))
                } }
            }
            used += 3
        }
    }
    var alpha = sum.map { Float($0 / Double(used)) }
    // Background noise leaves a small floor everywhere; treat it as zero.
    alpha = alpha.map { $0 < 0.03 ? 0 : $0 }
    let data = alpha.withUnsafeBufferPointer { Data(buffer: $0) }
    try! data.write(to: URL(fileURLWithPath: a[3]))
    print("alpha from", used / 3, "frames; max", alpha.max()!, "mean in star", alpha.filter { $0 > 0.1 }.reduce(0, +) / Float(max(1, alpha.filter { $0 > 0.1 }.count)))
    exit(0)
}

// encode
let (x0, y0, n) = (Int(a[5])!, Int(a[6])!, Int(a[7])!)
let (ow, oh) = (Int(a[8])!, Int(a[9])!)
let hevc = a[10] == "hevc"
let bitrate = Int(a[11])!
let alpha: [Float] = {
    let d = try! Data(contentsOf: URL(fileURLWithPath: a[4]))
    return d.withUnsafeBytes { Array($0.bindMemory(to: Float.self)) }
}()

let (r, out, track) = reader(a[2])
let fps = track.nominalFrameRate
let srcW = Double(track.naturalSize.width)
let dst = URL(fileURLWithPath: a[3])
try? FileManager.default.removeItem(at: dst)
let writer = try! AVAssetWriter(outputURL: dst, fileType: .mp4)
var props: [String: Any] = [
    AVVideoAverageBitRateKey: bitrate,
    AVVideoMaxKeyFrameIntervalKey: Int(fps.rounded()) * 2,
]
if !hevc { props[AVVideoProfileLevelKey] = AVVideoProfileLevelH264HighAutoLevel }
let input = AVAssetWriterInput(mediaType: .video, outputSettings: [
    AVVideoCodecKey: hevc ? AVVideoCodecType.hevc : AVVideoCodecType.h264,
    AVVideoWidthKey: ow,
    AVVideoHeightKey: oh,
    AVVideoCompressionPropertiesKey: props,
])
input.expectsMediaDataInRealTime = false
let adaptor = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: input, sourcePixelBufferAttributes: [
    kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
    kCVPixelBufferWidthKey as String: ow,
    kCVPixelBufferHeightKey as String: oh,
])
writer.add(input)
r.startReading()
writer.startWriting()
writer.startSession(atSourceTime: .zero)

let ctx = CIContext(options: [.workingColorSpace: CGColorSpaceCreateDeviceRGB()])
let scale = Double(ow) / srcW
var frames = 0
while let sample = out.copyNextSampleBuffer() {
    guard let pb = CMSampleBufferGetImageBuffer(sample) else { continue }
    // Reverse blend: observed = src*(1-a) + 255*a  =>  src = (observed - 255*a) / (1-a).
    withPixels(pb) { base, bpr in
        for j in 0..<n { for i in 0..<n {
            let al = alpha[j * n + i]
            guard al > 0 else { continue }
            let k = min(al, 0.92)
            let p = (y0 + j) * bpr + (x0 + i) * 4
            for ch in 0..<3 {
                let v = (Float(base[p + ch]) - 255 * k) / (1 - k)
                base[p + ch] = UInt8(max(0, min(255, v.rounded())))
            }
        } }
    }
    var img = CIImage(cvPixelBuffer: pb)
    if abs(scale - 1) > 0.001 {
        img = img.applyingFilter("CILanczosScaleTransform", parameters: [kCIInputScaleKey: scale, kCIInputAspectRatioKey: 1.0])
        img = img.applyingFilter("CIUnsharpMask", parameters: [kCIInputRadiusKey: 1.6, kCIInputIntensityKey: 0.45])
    }
    img = img.cropped(to: CGRect(x: 0, y: 0, width: ow, height: oh))
    var outPb: CVPixelBuffer?
    CVPixelBufferPoolCreatePixelBuffer(nil, adaptor.pixelBufferPool!, &outPb)
    ctx.render(img, to: outPb!)
    while !input.isReadyForMoreMediaData { usleep(1000) }
    adaptor.append(outPb!, withPresentationTime: CMSampleBufferGetPresentationTimeStamp(sample))
    frames += 1
}
input.markAsFinished()
let sem = DispatchSemaphore(value: 0)
writer.finishWriting { sem.signal() }
sem.wait()
print("status:", writer.status.rawValue, writer.error?.localizedDescription ?? "ok", "frames:", frames)
