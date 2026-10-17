type ImageBounds = { left: number; top: number; width: number; height: number };
type ImageTransform = { x: number; y: number; scale: number };

export function fitImageToSource(image: ImageBounds, source: ImageBounds, current: ImageTransform = { x: 0, y: 0, scale: 1 }): ImageTransform | null {
  if (image.width <= 0 || image.height <= 0 || source.width <= 0 || source.height <= 0) return null;
  return {
    x: current.x + source.left - image.left,
    y: current.y + source.top - image.top,
    scale: current.scale * source.width / image.width,
  };
}
