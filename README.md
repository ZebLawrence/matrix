# Matrix Rain Effect

A React-based implementation of the iconic "Matrix rain" effect with customizable parameters.

## Description

This project recreates the famous falling green characters effect from The Matrix movie using React and SASS. It features a fully customizable interface allowing users to adjust the animation in real-time.

## Features

- **Customizable Glyph Size**: Adjust the size of falling characters
- **Adjustable Rain Speed**: Control how fast the characters fall
- **Variable Glyph Change Rate**: Set how frequently characters morph
- **Chromatic Aberration Effect**: Toggle color shift effects for enhanced visuals
- **Responsive Design**: Automatically adapts to window size changes

## Getting Started

### Prerequisites

- Node.js (v14 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ZebLawrence/matrix.git
   cd matrix
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

Start the development server:
```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### Building for Production

Create an optimized production build:
```bash
npm run build
```

The build artifacts will be stored in the `build/` directory.

## Usage

Once the application is running, click the menu button in the bottom-left corner to access customization options:

- **Glyph Size**: Size in pixels of the falling characters
- **Rain Delay**: Time in seconds for the fastest drop to fall from top to bottom
- **Glyph Change Rate**: Rate at which characters randomly change (higher = slower change)
- **Chromatic Aberration**: Toggle blue and red color shift effect

## Technology Stack

- React 18.2.0
- SASS for styling
- Create React App

## Project Structure

```
matrix/
├── public/           # Static files
├── src/
│   ├── App.js       # Main application component
│   ├── App.scss     # Application styles
│   ├── RainDrop.js  # Individual rain drop component
│   ├── glyphData.json # Character set data
│   └── index.js     # Application entry point
├── package.json
└── README.md
```

## Performance Notes

- Smaller glyph sizes may impact performance on slower machines
- The chromatic aberration effect is GPU-intensive and may affect performance

## License

This project is licensed under the MIT License.

## Credits

Created by ZebLawrence

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.