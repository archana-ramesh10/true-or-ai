
// Provider information checked in December 2026.
// Provenance features vary by product, model, output format and workflow.
// A missing signal does not prove that an image is human-created.

export const CHECKED_ON = 'December 2026'

export const GENERATORS = [
  {
    name: 'OpenAI',
    short: 'OpenAI',
    methods: [
      'C2PA Content Credentials',
      'SynthID watermark on supported outputs',
    ],
    access:
      'OpenAI provides a public verification tool and a Content Provenance API. These check supported OpenAI provenance signals, including C2PA metadata and SynthID watermarks, in supported images.',
    limits:
      'Verification is limited to supported OpenAI signals. A missing signal does not rule out AI generation. A detected signal indicates processing by OpenAI tools, but does not establish the complete creation history.',
    link: 'https://openai.com/research/verify/',
  },
  {
    name: 'Google Gemini',
    short: 'Gemini',
    methods: [
      'SynthID watermark',
      'C2PA Content Credentials on supported content',
    ],
    access:
      'Users can upload an image to the Gemini app and ask whether it was generated or edited using Google AI. Google also expanded access to its SynthID Detector globally in October 2026.',
    limits:
      'SynthID verification identifies supported Google and partner signals, not every AI-generated image. Image modifications and unsupported generation systems can limit verification.',
    link: 'https://blog.google/innovation-and-ai/models-and-research/google-deepmind/synth-id-ai-content/',
  },
  {
    name: 'Midjourney',
    short: 'Midjourney',
    methods: [
      'Hidden image identification tag',
      'Official Midjourney image verification',
    ],
    access:
      'Midjourney provides a public verification service at midjourney.com/verify. Users can upload an image to check whether its embedded identification tag corresponds to a genuine Midjourney image.',
    limits:
      'Screenshots, edits and social media processing can remove the tag. A missing tag does not prove that Midjourney did not generate the image. The verification service also has daily usage limits.',
    link: 'https://docs.midjourney.com/hc/en-us/articles/48207461163661-Content-Authenticity',
  },
  {
    name: 'Stable Diffusion / Stability AI',
    short: 'Stable Diffusion',
    methods: [
      'C2PA Content Credentials in supported hosted outputs',
      'Watermarking support in some model implementations',
      'Generation metadata in some output formats',
    ],
    access:
      'Stability AI states that images generated through its APIs and first-party products can include C2PA Content Credentials. These can be inspected using public C2PA verification tools.',
    limits:
      'Open models can be run through different applications and configurations. Provenance features are not consistent across all Stable Diffusion models, forks or locally generated images.',
    link: 'https://kb.stability.ai/knowledge-base/content-credentials-c2pa-faq',
  },
  {
    name: 'Adobe Firefly',
    short: 'Firefly',
    methods: [
      'C2PA Content Credentials',
      'AI creation and editing provenance information',
    ],
    access:
      'Adobe automatically applies Content Credentials to assets where 100% of the pixels are generated using Adobe Firefly. Credentials can be inspected using Adobe Content Authenticity tools and supported C2PA validators.',
    limits:
      'Credentials can be removed or lost during screenshots, conversions and editing workflows that do not preserve them. They describe provenance information, not whether the image content is truthful.',
    link: 'https://helpx.adobe.com/ca/firefly/web/get-started/learn-the-basics/content-credentials-overview.html',
  },
]
