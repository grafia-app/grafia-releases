# Third-Party Notices and Licenses

This document contains notices and license information for third-party software used in Grafia.

## Neural Text-to-Speech (Piper)

Grafia uses the Piper TTS engine for local offline voice synthesis.

- **Piper TTS Engine**: Licensed under the MIT License.
  Copyright (c) 2023 Michael Hansen
- **Voice Models**:
    - **LJSpeech**: Public Domain.
    - **CMU Arctic**: MIT License.
    - **Thorsten-Voice**: Creative Commons Zero (CC0).
    - **Hi-Fi Multi-Speaker English TTS** (OpenSLR SLR109, reader 92 Cori Samuel; the Cori voice and the base model of several voices), **Talrómur**, **SIWIS** and others: Creative Commons Attribution 4.0 International (CC BY 4.0).
    - **Sharvard** (Sharvard corpus, Aubanel, García Lecumberri & Cooke): Creative Commons Attribution 3.0 Unported (CC BY 3.0).
    - **UPC Ona / UPC Pau**: Creative Commons Attribution-ShareAlike 3.0 Spain (CC BY-SA 3.0 ES).
    - **Google (Nepali)** (OpenSLR SLR43, Copyright 2016, 2017, 2018 Google LLC): Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0).
    - **Lada**: Apache License 2.0.
    - **Eva K / Riccardo** (M-AILABS Speech Dataset): BSD-style license. Copyright (c) 2017-2019 by the original creators @ M-AILABS, with the following license: Redistribution and use in any form, including any commercial use, with or without modification are permitted provided that the following conditions are met: (1) Redistributions of source data must retain the above copyright notice, this list of conditions and the following disclaimer. (2) Neither the name of the copyright holder nor the names of its contributors may be used to endorse or promote products derived from this downloaded data, source-code or binary-code without specific prior written permission. THIS DATA IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE and/or DATA, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
    - The license of each voice, with its attributions, is listed in the app under Settings → Credits.
- **eSpeak-NG**: Licensed under the GNU General Public License v3.0 (GPL-v3).
  _Note: eSpeak-NG is used as a standalone phonemizer component isolated in a Web Worker to ensure license compliance without affecting the application's core license._
  Source code: <https://github.com/espeak-ng/espeak-ng>
  In compliance with GPLv3 Section 3, a copy of the complete corresponding source code is available at the URL above or by written request at https://github.com/grafia-app/grafia-releases/issues. This offer is valid for three years from the date of distribution of this software.

## Neural Text-to-Speech (Kokoro)

Grafia also offers the Kokoro TTS engine for local offline voice synthesis.

- **Kokoro Model (Kokoro-82M)**: Licensed under the Apache License 2.0.
- **Voice Packs**: Apache License 2.0.
- **Tokenizer**: handled by `@huggingface/transformers` (Apache License 2.0).
  _Note: the Kokoro pipeline does not use eSpeak-NG; tokenization is performed by the Hugging Face tokenizer, so no GPL-licensed component is involved in this path._

## Neural Transcription (Whisper)

Grafia uses Whisper WASM for local offline transcription.

- **Whisper.cpp**: Licensed under the MIT License.
  Copyright (c) 2023 Georgi Gerganov

## Media Encoding (FFmpeg WebAssembly)

Grafia uses FFmpeg (compiled to WebAssembly) for client-side audio/video export
(WebM/VP9 + GIF) in the mini-DAW.

- **`@ffmpeg/ffmpeg`** (wrapper): MIT License.
- **FFmpeg core** (self-built WebAssembly): Licensed under the **GNU Lesser General Public License v2.1 or later (LGPL-2.1-or-later)**. It is FFmpeg's LGPL base with libvpx (VP9) + libopus, compiled **without** `--enable-gpl`, so it contains **no** GPL components (no x264/x265, no libpostproc).
  _Note: the core is a self-contained WebAssembly module loaded at runtime as a separate artifact via a blob URL (`src/services/media/ffmpegLoader.ts`). Both the ESM `ffmpeg-core.js` and the `.wasm` are vendored in `vendor/ffmpeg-core-lgpl/` and baked into `public/ffmpeg/` by `scripts/setup-ffmpeg-core.cjs`, served same-origin. It is not statically linked into and does not share code with Grafia's proprietary application bundle._
  Source code: the build recipe is in `scripts/ffmpeg-lgpl-build/`; upstream is FFmpeg <https://git.ffmpeg.org/ffmpeg.git> and ffmpeg.wasm <https://github.com/ffmpegwasm/ffmpeg.wasm>. A copy of the complete corresponding source code is available at those URLs or by written request at https://github.com/grafia-app/grafia-releases/issues.

## Fonts of the Draw whiteboard (Excalidraw)

Draw (`@excalidraw/excalidraw`, MIT License) shows its text with the fonts below. The app
serves them itself (`public/excalidraw-assets/fonts/`, copied from the package by
`scripts/setup-excalidraw-fonts.cjs`) instead of downloading them from a third-party host.
The fonts are not modified. Xiaolai (CJK) and Liberation Sans are not distributed.

Licensed under the SIL Open Font License, Version 1.1 (full text below):

- **Excalifont**: Copyright (c) 2024 by Excalidraw.
- **Virgil**: Copyright (c) 2011 by Your Own Font Foundry.
- **Nunito**: Copyright 2014 The Nunito Project Authors (https://github.com/googlefonts/nunito).
- **Lilita One**: Copyright (c) 2011 Juan Montoreano, with Reserved Font Names "Lilita One".
- **Cascadia Code**: Copyright (c) 2019 - Present, Microsoft Corporation, with Reserved Font Name Cascadia Code.
- **Assistant**: Copyright 2020 The Assistant Project Authors (https://github.com/hafontia/Assistant). Copyright 2010 The Source Sans Pro Authors (https://github.com/adobe-fonts/source-sans-pro), with Reserved Font Name 'Source'. Source is a trademark of Adobe Systems Incorporated.

Licensed under the MIT License (full text below):

- **Comic Shanns**: Copyright (c) 2018 Shannon Miwa, Copyright (c) 2023 Jesus Gonzalez, Copyright (c) 2023 Rodrigo Batista de Moraes, Copyright (c) 2024 Fini Jastrow, Copyright (c) 2024 Kyle Beechly.

<details>
<summary>SIL Open Font License, Version 1.1</summary>

```text
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
```

</details>

<details>
<summary>MIT License (Comic Shanns)</summary>

```text
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

</details>

## Core Frameworks and Libraries

- **React / React-DOM**: MIT License.
- **Vite / Vitest**: MIT License.
- **Tauri**: MIT License / Apache 2.0.
- **Capacitor**: MIT License.
- **RxDB**: Apache 2.0 (Core Plugins).
- **Dexie.js**: Apache 2.0.
- **Supabase JS**: MIT License.
- **ONNX Runtime**: MIT License.
- **Tesseract.js**: Apache 2.0.
- **Lucide Icons**: ISC License.
- **Tailwind CSS**: MIT License.
- **date-fns**: MIT License.
- **Sentry SDK**: MIT License.

## Other Third-Party Components

| Component                 | License            |
| ------------------------- | ------------------ |
| @anthropic-ai/sdk         | MIT                |
| @google/generative-ai     | Apache-2.0         |
| @hello-pangea/dnd         | Apache-2.0         |
| @huggingface/transformers | Apache-2.0         |
| htm-to-image              | MIT                |
| i18next                   | MIT                |
| jszip                     | MIT / GPLv3 (Dual) |
| mammoth                   | BSD-2-Clause       |
| pdfjs-dist                | Apache-2.0         |
| react-force-graph-2d      | MIT                |
| react-markdown            | MIT                |
| react-router-dom          | MIT                |
| react-syntax-highlighter  | MIT                |
| uuid                      | MIT                |

---

_Generated for Grafia Compliance - 2026-07-11_
