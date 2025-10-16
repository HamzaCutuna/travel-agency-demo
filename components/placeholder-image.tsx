import Image from 'next/image';

interface PlaceholderImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  fill?: boolean;
}

export function PlaceholderImage({ src, alt, width, height, className, fill }: PlaceholderImageProps) {
  // Check if it's a placeholder image path
  const isPlaceholder = src.startsWith('/images/') && !src.includes('placeholder');
  
  if (isPlaceholder) {
    // Return a placeholder div with gradient background
    const placeholderStyle = {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '14px',
      fontWeight: '500',
    };

    if (fill) {
      return (
        <div 
          className={`absolute inset-0 ${className}`}
          style={placeholderStyle}
        >
          {alt}
        </div>
      );
    }

    return (
      <div 
        className={className}
        style={{
          ...placeholderStyle,
          width: width || 300,
          height: height || 200,
        }}
      >
        {alt}
      </div>
    );
  }

  // Return normal Image component for real images
  if (fill) {
    return <Image src={src} alt={alt} fill className={className} />;
  }

  return (
    <Image 
      src={src} 
      alt={alt} 
      width={width || 300} 
      height={height || 200} 
      className={className} 
    />
  );
}
