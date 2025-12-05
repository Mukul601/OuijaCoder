# Planchette Component - Quick Reference Card

## 🚀 Quick Start

```typescript
import { Planchette, PlanchetteHandle } from './components/Planchette';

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

## 📋 Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `position` | `{ x: number, y: number }` | ✅ | Current position |
| `animating` | `boolean` | ✅ | Animation state |
| `onAnimationComplete` | `() => void` | ❌ | Completion callback |
| `ref` | `PlanchetteHandle` | ❌ | Control methods |

## 🎮 API Methods

### animateToTextPositions()
```typescript
const positions = [
  { x: 0, y: 0 },
  { x: 100, y: 50 },
  { x: 200, y: 100 }
];

await planchetteRef.current.animateToTextPositions(positions);
```

### stopAnimation()
```typescript
planchetteRef.current.stopAnimation();
```

## 🎨 CSS Classes

| Class | Purpose |
|-------|---------|
| `.planchette` | Base styles |
| `.planchette-animating` | Active animation state |
| `.planchette:focus-visible` | Keyboard focus |

## ⌨️ Keyboard Controls

| Key | Action |
|-----|--------|
| `Tab` | Focus planchette |
| `Esc` | Stop animation |

## 🔊 Audio

- **Format**: WAV (data URI)
- **Frequency**: 440Hz
- **Duration**: 30ms per beep
- **Volume**: 30%
- **Throttle**: 30ms minimum interval

## ♿ Accessibility

- ✅ ARIA labels (`role="img"`)
- ✅ Live regions (`aria-live="polite"`)
- ✅ Keyboard navigation
- ✅ Focus indicators
- ✅ Reduced motion support

## 🎯 Common Patterns

### Animate Text Spelling
```typescript
const animateText = async (text: string) => {
  const positions = text.split('').map((_, i) => ({
    x: i * 50,
    y: Math.sin(i * 0.5) * 30
  }));
  
  await planchetteRef.current.animateToTextPositions(positions);
};
```

### Circular Motion
```typescript
const animateCircle = async () => {
  const positions = Array.from({ length: 20 }, (_, i) => {
    const angle = (i / 20) * Math.PI * 2;
    return {
      x: Math.cos(angle) * 150,
      y: Math.sin(angle) * 150
    };
  });
  
  await planchetteRef.current.animateToTextPositions(positions);
};
```

### Stop on User Click
```typescript
<div onClick={() => planchetteRef.current?.stopAnimation()}>
  <Planchette ref={planchetteRef} {...props} />
</div>
```

## 🐛 Troubleshooting

### Audio Not Playing
- User must interact with page first (browser policy)
- Check browser console for errors
- Verify audio is not muted

### Animation Stuttering
- Check for other heavy operations
- Verify `will-change: transform` is applied
- Use Chrome DevTools Performance tab

### Focus Not Visible
- Ensure `tabIndex={0}` is set
- Check CSS for `outline: none` overrides
- Test with keyboard navigation

## 📊 Performance Tips

1. **Use `will-change`**: Already applied automatically
2. **Limit positions**: Keep path arrays under 1000 items
3. **Throttle updates**: Built-in 30ms throttle for audio
4. **Clean up**: Automatic cleanup on unmount

## 🔗 Related Files

- `src/client/components/Planchette.tsx` - Main component
- `src/client/components/PlanchetteExample.tsx` - Demo
- `src/client/components/PLANCHETTE_ENHANCEMENTS.md` - Full docs
- `planchette-styles.css` - Standalone CSS
- `PLANCHETTE_UPGRADE_SUMMARY.md` - Overview

## 📱 Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | Latest | ✅ Full |
| Firefox | Latest | ✅ Full |
| Safari | Latest | ✅ Full |
| Edge | Latest | ✅ Full |
| Mobile | Latest | ✅ Full |

## 🎓 Examples

See `PlanchetteExample.tsx` for:
- Circle animation demo
- Text spelling demo
- Stop controls
- Complete API usage

## 💡 Tips

1. **Always use refs** for programmatic control
2. **Await animations** for sequential effects
3. **Handle cleanup** in useEffect
4. **Test with keyboard** for accessibility
5. **Check reduced motion** preferences

## 🚨 Common Mistakes

❌ **Don't**: Forget to check if ref is null
```typescript
planchetteRef.current.animateToTextPositions(positions); // Error!
```

✅ **Do**: Check ref before calling
```typescript
if (planchetteRef.current) {
  await planchetteRef.current.animateToTextPositions(positions);
}
```

❌ **Don't**: Forget to await animations
```typescript
planchetteRef.current.animateToTextPositions(positions);
console.log('Done!'); // Runs immediately!
```

✅ **Do**: Await for completion
```typescript
await planchetteRef.current.animateToTextPositions(positions);
console.log('Done!'); // Runs after animation
```

## 📞 Need Help?

1. Check the full documentation
2. Review the example component
3. Test in the live demo at http://localhost:5173/
4. Check browser console for errors

---

**Version**: 2.0.0  
**Last Updated**: December 2024  
**Status**: ✅ Production Ready
