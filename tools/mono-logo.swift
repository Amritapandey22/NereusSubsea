// Turns a logo on a light background into a white mark with transparency (dark ink -> opaque white).
// Usage: swift mono-logo.swift <in> <out.png>
import AppKit
import CoreImage

let a = CommandLine.arguments
let src = CIImage(contentsOf: URL(fileURLWithPath: a[1]))!
let white = CIImage(color: .white).cropped(to: src.extent)
let flat = src.composited(over: white)
let ink = flat
    .applyingFilter("CIColorControls", parameters: [kCIInputSaturationKey: 0, kCIInputContrastKey: 1.35])
    .applyingFilter("CIColorInvert")
    .applyingFilter("CIMaskToAlpha")
let mark = white.applyingFilter("CIBlendWithAlphaMask", parameters: [
    kCIInputBackgroundImageKey: CIImage.empty(),
    kCIInputMaskImageKey: ink,
])
let ctx = CIContext()
let cg = ctx.createCGImage(mark, from: src.extent)!
let png = NSBitmapImageRep(cgImage: cg).representation(using: .png, properties: [:])!
try! png.write(to: URL(fileURLWithPath: a[2]))
