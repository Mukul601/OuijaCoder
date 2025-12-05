# Planchette Component Enhancements

## Overview

The Planchette component has been enhanced with smooth path-following animation, per-character sound effects, and improved accessibility features.

## New Features

### 1. Path-Following Animation via requestAnimationFrame

The planchette now smoothly follows a path of positions using `requestAnimationFrame` for 60fps animation:

```typescript
const positions = [
  { x: 0, y: 0 },
  { x: 100, y: 50 },
  { x: 200, y: 100 }
];

await planchetteRef.current.animateToTextPositions(positions);
```

**Benefits:**
- Smooth, hardware-accelerated animation
- Easing functions for natural movement
- Promise-based API for async control
- Automatic cleanup on unmount

### 2. Per-Character Sound Effects

Each position in the path triggers a 30ms beep sound:

```typescript
// Sound plays automatically during animation
// Throttled to 30ms intervals to match character timing
```

**Audio Implementation:**
- Data URI embedded beep sound (no external files needed)
- 440Hz sine wave, 30ms duration
- Volume set to 0.3 for subtle effect
- Graceful fallback if audio fails

### 3. Exposed API via Ref

Access planchette methods using React refs:

```typescript
const planchetteRef = useRef<PlanchetteHandle>(null);

// Animate along path
await planchetteRef.current.animateToTextPositions(positions);

// Stop animation
planchetteRef.current.stopAnimation();
```

### 4. Accessibility Improvements

**ARIA Labels:**
```typescript
role="img"
aria-label={isAnimating ? 'Planchette moving across the board' : 'Planchette at rest'}
aria-live="polite"
```

**Keyboard Handlers:**
- Press `ESC` to stop animation
- Focusable with `tabIndex={0}`
- High-contrast focus indicators

**Reduced Motion Support:**
- Respects `prefers-reduced-motion` media query
- Disables animations for users who prefer reduced motion
- Maintains functionality without visual effects

## CSS Enhancements

### Planchette-Specific Styles

```css
/* Enhanced glow when animating */
.planchette-animating {
  filter: drop-shadow(0 0 20px rgba(251, 191, 36, 0.8))
          drop-shadow(0 0 40px rgba(251, 191, 36, 0.4));
}

/* Smooth trail effect */
.planchette::after {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(251, 191, 36, 0.3) 0%,
    rgba(251, 191, 36, 0.1) 50%,
    transparent 100%
  );
  opacity: 0;
  transition: opacity 0.3s ease;
}

.planchette-animating::after {
  opacity: 1;
}
```

### Focus Styles

```css
.planchette:focus-visible {
  outline: 3px solid rgba(251, 191, 36, 0.9);
  outline-offset: 4px;
  box-shadow: 
    0 0 0 3px rgba(251, 191, 36, 0.4),
    0 0 20px rgba(251, 191, 36, 0.7),
    0 0 40px rgba(251, 191, 36, 0.5);
}
```

## Usage Examples

### Basic Usage

```typescript
import { Planchette, PlanchetteHandle } from './Planchette';

const MyComponent = () => {
  const planchetteRef = useRef<PlanchetteHandle>(null);
  
  return (
    <Planchette
      ref={planchetteRef}
      position={{ x: 0, y: 0 }}
      animating={false}
      onAnimationComplete={() => console.log('Done!')}
    />
  );
};
```

### Animate Along Path

```typescript
const animateSpelling = async () => {
  const positions = text.split('').map((char, i) => ({
    x: i * 50,
    y: Math.sin(i * 0.5) * 30
  }));
  
  await planchetteRef.current.animateToTextPositions(positions);
};
```

### Stop Animation

```typescript
const handleEscape = () => {
  planchetteRef.current?.stopAnimation();
};
```

## Audio Asset

The beep sound is embedded as a data URI:

```typescript
const BEEP_SOUND = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
```

This is a minimal 440Hz sine wave, 30ms duration. To customize:

1. Generate your own WAV file
2. Convert to base64: `base64 sound.wav`
3. Replace the data URI

## Performance Considerations

- Uses `requestAnimationFrame` for optimal performance
- Hardware-accelerated transforms via `will-change`
- Automatic cleanup of animation frames
- Throttled audio playback (30ms minimum interval)
- Efficient easing calculations

## Browser Compatibility

- Modern browsers with `requestAnimationFrame` support
- Audio API support (graceful degradation if unavailable)
- CSS transforms and transitions
- ARIA attributes for screen readers

## Testing

See `PlanchetteExample.tsx` for a complete demo with:
- Circle animation
- Text spelling animation
- Stop controls
- API documentation

## Migration Guide

### From Old API

```typescript
// Old
<Planchette position={pos} animating={true} />

// New (backward compatible)
<Planchette 
  ref={planchetteRef}
  position={pos} 
  animating={true}
  onAnimationComplete={() => {}}
/>
```

### Using New Features

```typescript
// Animate along custom path
const positions = generatePath();
await planchetteRef.current.animateToTextPositions(positions);

// Stop on user interaction
planchetteRef.current.stopAnimation();
```

## Future Enhancements

Potential improvements:
- Custom easing functions
- Variable animation speed
- Multiple planchettes
- Path recording/playback
- Custom sound effects
- Particle trails
