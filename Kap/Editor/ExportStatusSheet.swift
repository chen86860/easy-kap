import AppKit
import AVFoundation
import SwiftUI

/// The sheet over the editor while converting, and what came of it.
struct ExportStatusSheet: View {
  let model: EditorModel

  var body: some View {
    VStack(spacing: 16) {
      switch model.exportState {
      case .idle:
        EmptyView()
      case .exporting(let progress):
        Text("Converting to \(model.format.title)…").font(.headline)
        ProgressView(value: progress)
        Text(progress.formatted(.percent.precision(.fractionLength(0))))
          .font(.callout.monospacedDigit())
          .foregroundStyle(.secondary)
        Button("Cancel", role: .cancel, action: model.cancelExport)
          .keyboardShortcut(.cancelAction)
      case let .finished(url, options, delivery):
        ExportResultView(url: url, options: options, delivery: delivery, onDone: model.dismissExportResult)
      case .failed(let message):
        Image(systemName: "exclamationmark.triangle.fill")
          .font(.system(size: 40))
          .foregroundStyle(.orange)
        Text("Conversion Failed").font(.headline)
        Text(message).foregroundStyle(.secondary).multilineTextAlignment(.center)
        Button("OK", action: model.dismissExportResult).keyboardShortcut(.defaultAction)
      }
    }
    .padding(24)
    .frame(width: 360)
    .interactiveDismissDisabled(model.isExporting)
  }
}

/// What a finished export made: a preview that can be dragged into another app, what was exported, and where it went.
private struct ExportResultView: View {
  let url: URL
  let options: ExportOptions
  /// What happened after converting, e.g. "Copied to Clipboard"; `nil` when the file was saved to disk.
  let delivery: EditorModel.Delivery?
  let onDone: () -> Void

  @State private var thumbnail: NSImage?
  @State private var isThumbnailLoaded = false
  @State private var isCopied = false

  private static let thumbnailSize = CGSize(width: 312, height: 176)

  var body: some View {
    VStack(spacing: 16) {
      preview
      VStack(spacing: 4) {
        Label(
          delivery?.message ?? String(localized: "Exported"),
          systemImage: delivery?.succeeded == false ? "exclamationmark.triangle.fill" : "checkmark.circle.fill"
        )
        .font(.headline)
        .symbolRenderingMode(.multicolor)
        Text(url.lastPathComponent)
          .lineLimit(2)
          .truncationMode(.middle)
          .multilineTextAlignment(.center)
        Text(details)
          .font(.callout.monospacedDigit())
          .foregroundStyle(.secondary)
        if delivery == nil {
          Button(String(localized: "Saved in \(folderName)"), action: reveal)
            .buttonStyle(.link)
            .font(.callout)
            .help("Show in Finder")
        }
      }
      buttons
    }
    .task(id: url) {
      thumbnail = await Self.makeThumbnail(of: url, format: options.format)
      isThumbnailLoaded = true
    }
    .task(id: isCopied) {
      // Tied to this view, so closing the sheet first cancels it rather than closing the next one.
      guard isCopied, (try? await Task.sleep(for: .seconds(0.8))) != nil else { return }
      onDone()
    }
  }

  @ViewBuilder private var preview: some View {
    if let thumbnail {
      Image(nsImage: thumbnail)
        .resizable()
        .scaledToFit()
        .clipShape(.rect(cornerRadius: 8))
        .overlay { RoundedRectangle(cornerRadius: 8).strokeBorder(.separator) }
        .frame(width: previewSize.width, height: previewSize.height)
        .onDrag { NSItemProvider(contentsOf: url) ?? NSItemProvider() }
        .help("Drag to another app to share")
    } else if !isThumbnailLoaded {
      RoundedRectangle(cornerRadius: 8)
        .fill(.quaternary)
        .frame(width: previewSize.width, height: previewSize.height)
    } else {
      Image(nsImage: NSWorkspace.shared.icon(forFile: url.path))
        .resizable()
        .frame(width: 64, height: 64)
        .onDrag { NSItemProvider(contentsOf: url) ?? NSItemProvider() }
        .help("Drag to another app to share")
    }
  }

  /// The export's own shape, fitted into the space for the preview, so the sheet keeps its size once the thumbnail loads.
  private var previewSize: CGSize {
    let size = options.outputSize
    guard size.width > 0, size.height > 0 else { return Self.thumbnailSize }
    let scale = min(Self.thumbnailSize.width / size.width, Self.thumbnailSize.height / size.height)
    return CGSize(width: (size.width * scale).rounded(), height: (size.height * scale).rounded())
  }

  private var folderName: String {
    FileManager.default.displayName(atPath: url.deletingLastPathComponent().path)
  }

  private var buttons: some View {
    HStack {
      if delivery == nil {
        Button("Show in Finder", action: reveal).keyboardShortcut("r")
      }
      Spacer()
      Button("Done", action: onDone).keyboardShortcut(.cancelAction)
      if delivery == nil {
        Button(action: copy) {
          Label(isCopied ? "Copied" : "Copy", systemImage: "checkmark")
            .labelStyle(CopyLabelStyle(showsIcon: isCopied))
        }
        .buttonStyle(.borderedProminent)
        .keyboardShortcut("c")
      }
    }
    .controlSize(.large)
  }

  /// `864×683 · 0:02 · 16 fps · 191 KB`
  private var details: String {
    let size = options.outputSize
    var parts = [
      "\(Int(size.width))×\(Int(size.height))",
      Timecode.short(options.end - options.start),
      "\(options.fps) fps"
    ]
    if let bytes = try? url.resourceValues(forKeys: [.fileSizeKey]).fileSize {
      parts.append(bytes.formatted(.byteCount(style: .file)))
    }
    return parts.joined(separator: " · ")
  }

  private func reveal() {
    NSWorkspace.shared.activateFileViewerSelecting([url])
  }

  private func copy() {
    NSPasteboard.general.clearContents()
    NSPasteboard.general.writeObjects([url as NSURL])
    withAnimation(.snappy) { isCopied = true }
  }

  /// The first frame: AVFoundation for videos, the image itself for GIF and APNG.
  private static func makeThumbnail(of url: URL, format: ExportFormat) async -> NSImage? {
    guard format.isVideo else { return NSImage(contentsOf: url) }
    let generator = AVAssetImageGenerator(asset: AVURLAsset(url: url))
    generator.appliesPreferredTrackTransform = true
    generator.maximumSize = CGSize(width: thumbnailSize.width * 2, height: thumbnailSize.height * 2)
    guard let image = try? await generator.image(at: .zero).image else { return nil }
    return NSImage(cgImage: image, size: .zero)
  }
}

/// Shows the icon only once copying is done, so the button reads "Copy", then "✓ Copied".
private struct CopyLabelStyle: LabelStyle {
  let showsIcon: Bool

  func makeBody(configuration: Configuration) -> some View {
    HStack(spacing: 4) {
      if showsIcon { configuration.icon }
      configuration.title
    }
  }
}
