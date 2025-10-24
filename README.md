# Editable HTML Poster

A web application that allows users to import, visually edit, and export HTML files inside a fixed 720×720 pixel design area. Built with Next.js, TypeScript, and Tailwind CSS.

## 🎯 Features

### Core Functionality
- **HTML Import**: Upload `.html` files or paste raw HTML content
- **Visual Canvas**: 720×720px fixed stage for editing
- **Element Selection**: Click to select elements with visual highlighting
- **Text Editing**: Double-click text elements to edit content inline
- **Image Replacement**: Upload new images or specify URLs
- **Drag & Drop**: Reposition elements with absolute positioning
- **Property Editor**: Modify element properties (position, size, colors, fonts)
- **Add Elements**: Create new text blocks and images
- **Delete Elements**: Remove selected elements
- **HTML Export**: Download edited HTML with preserved structure

### Security
- HTML sanitization using **DOMPurify** to prevent XSS attacks
- Exported files include metadata tag: `<meta data-generated-by="editable-html-poster" />`

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+ and npm installed

### Installation

1. **Navigate to the project directory**:
   ```bash
   cd "c:\Users\prith\Downloads\Vigovia-assignment-main (2)"
   ```

2. **Install dependencies** (if not already done):
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📖 How to Use

1. **Import HTML**:
   - Click "Import HTML" button
   - Upload a `.html` file or paste HTML content
   - The content will render in the 720×720px canvas

2. **Select Elements**:
   - Click any element in the canvas to select it
   - Selected element shows a blue border
   - Properties appear in the right panel

3. **Edit Text**:
   - Double-click text in the Properties Panel to edit
   - Modify font size, color, and weight
   - Changes apply immediately

4. **Edit Images**:
   - Select an image element
   - Upload a new image file or enter a URL
   - Edit alt text, dimensions

5. **Move Elements**:
   - Select an element
   - Modify Left/Top values in Properties Panel
   - Elements use absolute positioning

6. **Add New Elements**:
   - Click "+ Text" to add a text block
   - Click "+ Image" to add an image
   - New elements appear with default styling

7. **Delete Elements**:
   - Select an element
   - Click "Delete" button in toolbar

8. **Export**:
   - Click "Export HTML"
   - Downloads a `.html` file with all modifications
   - File maintains visual fidelity when opened in browser

## 🏗️ Architecture & SOLID Principles

### Project Structure

```
app/
├── layout.tsx          # Root layout with metadata
├── page.tsx            # Main page component
└── globals.css         # Global styles with Tailwind directives

components/
├── EditorContext.tsx   # State management (Context API)
├── Toolbar.tsx         # Import/Export/Add/Delete actions
├── Canvas.tsx          # 720×720 editable stage
└── PropertiesPanel.tsx # Element property editor
```

### SOLID Principles Implementation

#### **S - Single Responsibility Principle**
Each component has one clear responsibility:
- **EditorContext**: Manages global state (selected element, HTML content, refs)
- **Toolbar**: Handles user actions (import, export, add, delete)
- **Canvas**: Renders and manages the editable stage
- **PropertiesPanel**: Displays and updates element properties

#### **O - Open/Closed Principle**
- Components are open for extension through props and context
- HTML parsing logic can be extended without modifying core components
- New element types can be added by extending the selection logic

#### **L - Liskov Substitution Principle**
- React components follow predictable interfaces
- All interactive elements implement consistent event handlers
- State updates follow React's immutability principles

#### **I - Interface Segregation Principle**
- Context provides only necessary state/methods to consumers
- Components receive only the props they need
- Properties panel conditionally shows relevant fields based on element type

#### **D - Dependency Inversion Principle**
- Components depend on the EditorContext abstraction, not concrete implementations
- useEditor() hook provides consistent interface regardless of underlying state management
- HTML sanitization is abstracted through DOMPurify library

### State Management

Uses **React Context API** for:
- Selected element tracking
- HTML content storage
- Stage reference sharing
- Refresh triggering for re-renders

### Key Design Decisions

1. **Absolute Positioning**: All editable elements use absolute positioning for precise poster layouts
2. **Direct DOM Manipulation**: For performance and simplicity in handling dynamic HTML
3. **Client-Side Only**: Uses 'use client' directive as editing requires browser APIs
4. **Inline Styles**: Elements preserve inline styles for export fidelity
5. **Sanitization**: DOMPurify prevents XSS while allowing safe HTML rendering

## 📦 Dependencies

### Core Dependencies
- **next** (15.0.0): React framework with App Router
- **react** (18.3.1): UI library
- **react-dom** (18.3.1): React DOM renderer
- **dompurify** (3.0.6): HTML sanitization
- **react-draggable** (4.4.6): Drag functionality (prepared for future enhancements)

### Dev Dependencies
- **typescript** (5.3.0): Type safety
- **tailwindcss** (3.4.0): Utility-first CSS
- **eslint**: Code quality
- **@types/***: TypeScript definitions

## ✅ Test with Sample HTML

Use this example to test all features:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Sample Poster</title>
  <style>
    body { margin: 0; padding: 0; }
    .poster {
      width: 720px; height: 720px; position: relative;
      background: #f3f4f6; overflow: hidden; font-family: sans-serif;
    }
    .title {
      position: absolute; top: 80px; left: 40px;
      font-size: 48px; font-weight: bold; color: #111827;
    }
    .subtitle {
      position: absolute; top: 160px; left: 40px;
      font-size: 20px; color: #374151;
    }
    .hero {
      position: absolute; bottom: 0; right: 0; width: 380px; height: 380px;
      object-fit: cover; border-top-left-radius: 16px;
    }
  </style>
</head>
<body>
<div class="poster">
  <h1 class="title">Summer Sale</h1>
  <p class="subtitle">Up to <strong>50% off</strong> on select items!</p>
  <img class="hero" src="https://images.unsplash.com/photo-1520975922284-7bcd4290b0e1?q=80&w=1200&auto=format&fit=crop" alt="Model" />
</div>
</body>
</html>
```

## 🚧 Known Limitations

1. **Folder Name Restriction**: The project cannot use create-next-app with folder names containing spaces or special characters. Manual setup was used instead.

2. **Drag Functionality**: react-draggable is installed but not fully integrated. Element movement currently works through property editing.

3. **No Undo/Redo**: History stack not implemented in this version.

4. **Limited CSS Support**: External stylesheets and complex CSS selectors may not fully render in the canvas.

5. **No Multi-Select**: Only single element selection is supported.

6. **Browser-Only**: Requires browser APIs, no SSR support.

## 🔮 Potential Improvements

### High Priority
- **Undo/Redo Stack**: Implement command pattern for action history
- **Full Drag Integration**: Complete react-draggable implementation with bounds checking
- **Zoom & Pan**: Add canvas navigation for better UX
- **Element Tree View**: Hierarchical display of all elements
- **Snapping Guides**: Visual alignment helpers during drag

### Medium Priority
- **Keyboard Shortcuts**: Ctrl+Z (undo), Ctrl+C/V (copy/paste), Delete key
- **Multi-Select**: Shift+click for multiple element selection
- **Group Operations**: Move/style multiple elements together
- **Layer Management**: Z-index control for element stacking
- **Style Presets**: Quick apply common styles

### Low Priority
- **Export Options**: PNG/PDF export alongside HTML
- **Templates Library**: Pre-made poster templates
- **Collaboration**: Real-time multi-user editing
- **Cloud Storage**: Save/load projects from cloud
- **Accessibility**: Enhanced keyboard navigation and screen reader support

## 🛡️ Security Considerations

- **DOMPurify Integration**: All imported HTML is sanitized
- **CSP Headers**: Consider adding Content Security Policy in production
- **File Size Limits**: Implement upload size restrictions
- **Input Validation**: Properties are validated before applying

## 📄 License

This project is created as an evaluation task for Frontend Engineer position.

## 🤝 Development Notes

### TypeScript Strictness
- Strict mode enabled for type safety
- All components are fully typed
- No implicit `any` types

### Code Style
- ESLint with Next.js config
- Consistent component structure
- Clear naming conventions

### Performance
- Minimal re-renders through context optimization
- Direct DOM updates where appropriate
- Efficient event handling

---

**Created by**: Frontend Engineer Candidate  
**Framework**: Next.js 15 with App Router  
**Last Updated**: October 2025
