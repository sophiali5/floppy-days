export function Wallpaper() {
  return (
    <img
      src="/wallpapers/meadow-morning.png"
      alt=""
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
      }}
    />
  );
}
