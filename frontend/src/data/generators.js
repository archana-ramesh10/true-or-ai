// Provider information checked in December 2026. Provenance features change often,
// so confirm against each provider's documentation before relying on this.
export const CHECKED_ON = 'December 2026'

export const GENERATORS = [
  {
    name: 'OpenAI / DALL·E',
    short: 'OpenAI',
    methods: ['C2PA Content Credentials', 'SynthID watermark (added 2026)'],
    access: 'OpenAI offers a public web checker (openai.com/verify) and a Content Provenance API for its own signals. API use needs an OpenAI account.',
    limits: 'Metadata can be stripped and watermarks can degrade. Older images may carry no watermark. No signal does not mean the image is not AI-made.',
    link: 'https://openai.com/research/verify/',
  },
  {
    name: 'Google Gemini',
    short: 'Gemini',
    methods: ['SynthID watermark', 'C2PA Content Credentials on supported outputs'],
    access: 'Users can ask the Gemini app whether an image was made with Google AI. This project does not assume any public API for SynthID image checks.',
    limits: 'SynthID only covers supported Google and partner systems. App checks have usage limits and cannot be automated by this project.',
    link: 'https://blog.google/innovation-and-ai/products/ai-image-verification-gemini-app/',
  },
  {
    name: 'Midjourney',
    short: 'Midjourney',
    methods: ['Descriptive metadata in some downloads'],
    access: 'No public verification service or API, no C2PA manifest and no known invisible watermark at the time of checking.',
    limits: 'Metadata is unsigned, easy to edit or remove, and is weak evidence only. Attribution is often not possible.',
    link: 'https://docs.midjourney.com/',
  },
  {
    name: 'Stable Diffusion',
    short: 'Stable Diffusion',
    methods: ['Invisible watermark in some official releases', 'Generation parameters saved in PNG text by some tools'],
    access: 'No single verification service. The model is openly available and runs in many tools with different behaviour.',
    limits: 'Local users can disable watermarking and remove parameters. Custom models and forks are very hard to identify.',
    link: 'https://stability.ai/',
  },
  {
    name: 'Adobe Firefly',
    short: 'Firefly',
    methods: ['C2PA Content Credentials applied automatically'],
    access: 'Content Credentials can be inspected with Adobe Content Authenticity tools or open-source C2PA libraries.',
    limits: 'Screenshots or re-saving can remove the embedded credential. A credential describes the file’s history, not whether its content is truthful.',
    link: 'https://contentauthenticity.adobe.com/',
  },
]
