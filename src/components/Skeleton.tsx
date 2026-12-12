export interface SkeletonProps {
  width?: string | number
  height?: string | number
  className?: string
  circle?: boolean
}

export function Skeleton({ width, height, className = '', circle = false }: SkeletonProps) {
  const style = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height,
  }

  return <span className={`ottimo skeleton ${circle ? 'skeleton--circle' : ''} ${className}`.trim()} style={style} aria-hidden="true" />
}