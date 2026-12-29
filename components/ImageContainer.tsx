import NextImage from 'next/image'
import useMeasure from 'react-use-measure'
import { withQuery } from 'ufo'

import { cn } from '~/lib/utils'

import type { ImageProps } from 'next/image'
import type React from 'react'

export const ImageContainer = ({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      'my-2 relative block w-full aspect-video [&_img]:rounded-lg [&_img]:shadow-lg',
      className,
    )}
    {...props}
  >
    {children}
  </div>
)

const styles: React.CSSProperties = {
  width: '100%',
  aspectRatio: '2/1',
}

const RealmeSvgImage = ({ imgStyle, style, src, ...props }: React.ImgHTMLAttributes<HTMLImageElement> & { imgStyle?: React.ImgHTMLAttributes<HTMLImageElement>['style'] }) => {
  const [ref, bounds] = useMeasure()
  const ready = bounds.width > 0 && bounds.height > 0
  return (
    <div ref={ref} style={{ ...styles, ...style }}>
      {ready && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          {...props}
          style={imgStyle}
          src={withQuery(src as string, {
            width: bounds.width.toString(),
            height: bounds.height.toString(),
          })}
        />
      )}
    </div>
  )
}

export const Image = (
  { fallbackImgElement = 'next', number, ...props }: ImageProps &
  React.ImgHTMLAttributes<HTMLImageElement> & { fallbackImgElement?: 'next' | 'raw'; number?: number | string },
) => {
  const useViewTransition = typeof number !== 'undefined'
  const style = useViewTransition
    ? { viewTransitionName: `cover-${number}`, contain: 'layout' } as any
    : {}
  return (
    <>
      {typeof props.src === 'string' && !props.src.includes('https://realme')
        ? (
            fallbackImgElement === 'next'
              ? (
                <NextImage
                  style={{ ...props.style, ...style, objectFit: 'cover' }}
                  src={props.src}
                  alt={props.alt}
                  sizes="(min-width: 768px) 800px, 100vw"
                  fill
                />
                )
              : (
                // eslint-disable-next-line @next/next/no-img-element
                <img {...props} style={style} />
                )
          )
        : (
          <RealmeSvgImage {...props} src={props.src as string} alt={props.alt} imgStyle={style} className="w-full object-fill" />
          )}
    </>
  )
}
