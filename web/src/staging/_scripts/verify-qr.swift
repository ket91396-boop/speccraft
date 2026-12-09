import Foundation
import AppKit
import Vision
let url = URL(fileURLWithPath: "/Users/kt/Desktop/UIWEB/web/src/staging/_scripts/qr-test.pgm")
guard let image = NSImage(contentsOf: url), let cg = image.cgImage(forProposedRect: nil, context: nil, hints: nil) else { fatalError("Cannot load QR test image") }
let request = VNDetectBarcodesRequest()
request.symbologies = [.qr]
try VNImageRequestHandler(cgImage: cg).perform([request])
let values = (request.results ?? []).compactMap { $0.payloadStringValue }
print(values)
if !values.contains("https://a.co") { exit(1) }
