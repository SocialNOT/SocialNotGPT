# **App Name**: OpenSourceAI

## Core Features:

- Animated Header: Display an animated header using Three.js and GSAP to create a cinematic animation.
- Chat History: Maintain a virtualized chat history displayed in a bubble style, with streaming assistant messages featuring a typewriter animation and progress bar.
- Image Generation: Allow users to generate images using the Gemini API based on a provided prompt and selected style presets.
- Image Gallery: Display generated image thumbnails in a grid, with a lightbox feature to view larger images.
- Text Generation: Generate text using Gemini and stream the responses.
- Creative control tool: Generate Image prompts using generative AI.
- API Proxy: Act as a backend proxy to the Gemini API, handling authentication and throttling requests to deliver tokens incrementally via Server-Sent Events or WebSocket.

## Style Guidelines:

- Background color: Deep black/near-black (#121212) for a cinematic feel.
- Primary color: Neon teal (#00FFCC) for an electrifying digital presence.
- Accent color: Electric purple (#A020F0) to complement the teal and add contrast.
- Headline font: 'Space Grotesk' sans-serif for large headlines. Body: 'Inter' sans-serif for other UI text.
- Monospace microcopy font: 'Source Code Pro' for system messages.
- Use minimalistic icons that fit the theme of sentinel-as-avatar. These are used sparingly and highlight interaction points.
- Incorporate subtle parallax effects, card entrance animations, and a typewriter effect for streaming text to enhance user experience.
- Implement a bottom navigation bar for mobile with a maximum of 5 modules for key features, ensuring a fully responsive interface.