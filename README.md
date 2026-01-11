# Simple React Matrix Rain

A React-based visualization of the iconic Matrix rain effect with customizable parameters and interactive controls.

## Architecture

```mermaid
flowchart TD
    subgraph Entry
        index["index.js<br/>(React entry)"]
    end

    subgraph Components
        App["App.js<br/>(Main controller)"]
        RainDrop["RainDrop.js<br/>(Column component)"]
    end

    subgraph Data
        glyphs["glyphData.json<br/>(205 Unicode chars)"]
    end

    subgraph Styles
        scss["App.scss<br/>(Animations & effects)"]
    end

    index --> App
    App -->|"creates N columns"| RainDrop
    RainDrop -->|"imports"| glyphs
    scss -->|"styles"| App
    scss -->|"animates"| RainDrop
```

## How It Works

- **App.js**: Main controller that manages state (font size, speed, change rate, visual effects), calculates responsive grid dimensions based on viewport, and renders an array of RainDrop columns
- **RainDrop.js**: Individual column component that renders a vertical stack of glyphs with CSS animation, randomly mutating characters over time for the "living" effect
- **App.scss**: Styling with green color scheme (#79ff89), webkit mask gradient for fade-out at top, falling keyframe animation, and optional chromatic aberration effect
- **glyphData.json**: Pool of 205 Unicode characters including Greek letters, mathematical symbols, and currency signs

## Features

- Responsive grid that adjusts to viewport size
- Customizable glyph size (affects grid density)
- Adjustable rain speed and glyph change rate
- Optional chromatic aberration effect (blue/red shadows)
- Interactive options menu

## Running Locally

```bash
# Install dependencies
npm install

# Start development server (opens at http://localhost:3000)
npm start

# Build for production
npm run build
```
