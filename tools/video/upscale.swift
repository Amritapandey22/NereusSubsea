// Crops, Lanczos-upscales and sharpens a clip, then re-encodes it as H.264 (video only).
// Usage: swift upscale.swift <in.mp4> <out.mp4> <cropX> <cropY> <cropW> <cropH> <outW> <outH> [bitrate] [endSeconds]
// Crop rect is in source pixels from the top-left.
import AVFoundation
import CoreImage

let a = CommandLine.arguments
let src = AVURLAsset(url: URL(fileURLWithPath: a[1]))
let out = URL(fileURLWithPath: a[2])
let (cx, cy, cw, ch) = (Double(a[3])!, Double(a[4])!, Double(a[5])!, Double(a[6])!)
let (ow, oh) = (Int(a[7])!, Int(a[8])!)
let bitrate = a.count > 9 ? Int(a[9])! : 6_000_000

let track = src.tracks(withMediaType: .video)[0]
let srcH = Double(track.naturalSize.height)
let fps = track.nominalFrameRate

let reader = try! AVAssetReader(asset: src)
if a.count > 10 {
    // Trim: keep only [0, endSeconds).
    reader.timeRange = CMTimeRange(start: .zero, duration: CMTime(seconds: Double(a[10])!, preferredTimescale: 600))
}
let readOut = AVAssetReaderTrackOutput(track: track, outputSettings: [
    kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
])
reader.add(readOut)

try? FileManager.default.removeItem(at: out)
let writer = try! AVAssetWriter(outputURL: out, fileType: .mp4)
let input = AVAssetWriterInput(mediaType: .video, outputSettings: [
    AVVideoCodecKey: AVVideoCodecType.h264,
    AVVideoWidthKey: ow,
    AVVideoHeightKey: oh,
    AVVideoCompressionPropertiesKey: [
        AVVideoAverageBitRateKey: bitrate,
        AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel,
        AVVideoMaxKeyFrameIntervalKey: Int(fps.rounded()) * 2,
    ],
])
input.expectsMediaDataInRealTime = false
let adaptor = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: input, sourcePixelBufferAttributes: [
    kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
    kCVPixelBufferWidthKey as String: ow,
    kCVPixelBufferHeightKey as String: oh,
])
writer.add(input)
reader.startReading()
writer.startWriting()
writer.startSession(atSourceTime: .zero)

let ctx = CIContext(options: [.workingColorSpace: CGColorSpaceCreateDeviceRGB()])
let scale = Double(ow) / cw
// CoreImage's origin is bottom-left, so flip the crop's y.
let crop = CGRect(x: cx, y: srcH - cy - ch, width: cw, height: ch)
var n = 0
while let sample = readOut.copyNextSampleBuffer() {
    guard let pb = CMSampleBufferGetImageBuffer(sample) else { continue }
    let t = CMSampleBufferGetPresentationTimeStamp(sample)
    var img = CIImage(cvPixelBuffer: pb).cropped(to: crop)
    img = img.transformed(by: CGAffineTransform(translationX: -crop.minX, y: -crop.minY))
    img = img.applyingFilter("CILanczosScaleTransform", parameters: [kCIInputScaleKey: scale, kCIInputAspectRatioKey: 1.0])
    img = img.applyingFilter("CIUnsharpMask", parameters: [kCIInputRadiusKey: 2.2, kCIInputIntensityKey: 0.55])
    img = img.applyingFilter("CISharpenLuminance", parameters: [kCIInputSharpnessKey: 0.35])
    img = img.cropped(to: CGRect(x: 0, y: 0, width: ow, height: oh))
    var outPb: CVPixelBuffer?
    CVPixelBufferPoolCreatePixelBuffer(nil, adaptor.pixelBufferPool!, &outPb)
    ctx.render(img, to: outPb!)
    while !input.isReadyForMoreMediaData { usleep(1000) }
    adaptor.append(outPb!, withPresentationTime: t)
    n += 1
}
input.markAsFinished()
let sem = DispatchSemaphore(value: 0)
writer.finishWriting { sem.signal() }
sem.wait()
print("status:", writer.status.rawValue, writer.error?.localizedDescription ?? "ok", "frames:", n)
