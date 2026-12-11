# Portrait Image Notes

- **Source**: Original studio portrait (`819×1024`, solid blue backdrop).
- **Background Removal**: Full-resolution chroma-key separation with smooth alpha ramp (`dist 76..138`) and blue-spill decontamination on semi-transparent edges so the headscarf and suit sleeves remain natural with no blue fringe.
- **Tonal Polish**: Subtle shadow lift on dark suit pixels (`luminance < 55`) so jacket folds and lapel details separate from the Ink (`#0D0C0B`) background, while keeping skin tones untouched.
- **Upscaling & Sharpening**: Lanczos3 resize to `900`, `1400`, `1800`, and `2400` px heights with mild sharpening (`sigma: 0.8`) and zero face-reshaping or smoothing.
- **Background Separation**: Radial Coral (`#D94E34`) glow behind head/shoulders plus subtle CSS coral rim light (`drop-shadow(0 0 28px rgba(217,78,52,0.35))`).
- **Exports**: Transparent WebP and AVIF at `900`, `1400`, `1800`, and `2400` px heights, plus `/public/images/neha.webp` (`1800` px height).
