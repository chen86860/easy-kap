/** Shown in the FAQ section and emitted as FAQPage structured data, so the two never drift apart. */
export const faq: { question: string; answer: string }[] = [
  {
    question: "Is Easy Kap the Kap screen recorder?",
    answer:
      "Easy Kap is an independent screen recorder inspired by Kap by Wulkano. It keeps Kap's workflow (the menu bar recorder, the area picker and the hover-to-trim editor) and rebuilds it natively in Swift. It is not affiliated with or endorsed by Wulkano.",
  },
  {
    question: "Is Kap still maintained? What's a good Kap alternative?",
    answer:
      "Kap's last release, 3.6.0, shipped in October 2022. Easy Kap is a free, open source Kap alternative built on ScreenCaptureKit, Apple's current capture framework, for macOS 15 and later on Apple Silicon and Intel. There's no Electron and no bundled ffmpeg.",
  },
  {
    question: "How do I record my Mac screen as a GIF?",
    answer:
      "Press ⇧⌘K or click the ring in the menu bar, drag over the area you want, and record. When you stop, trim the clip in the editor and export it as GIF, at up to 50 fps and looping forever by default.",
  },
  {
    question: "Easy Kap vs CleanShot X: which should I use?",
    answer:
      "CleanShot X is a paid, all-in-one capture app with screenshots, annotation and cloud sharing. Easy Kap does one job: screen recordings exported as GIF, MP4, HEVC or APNG, free and with no account. If recording is all you need, Easy Kap covers it.",
  },
  {
    question: "Can it record system audio and the microphone?",
    answer:
      "Yes. Easy Kap records system audio and your microphone together, with no extra audio driver, and mixes them into one track in MP4 and HEVC exports.",
  },
  {
    question: "Is Easy Kap free?",
    answer: "Yes. It's open source under the MIT license, with no account and no subscription. Updates install themselves.",
  },
];
