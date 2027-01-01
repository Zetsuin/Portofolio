import styles from './Slab.module.css';

export default function Slab({
  variant = 'slab',
  fill = 'black',
  outline = true,
  shadow = false,
  shadowColor = 'red',
  className = '',
  style,
  children,
}) {
  const shapeClass = styles[variant] || styles.slab;

  return (
    <div className={`${styles.root} ${className}`} style={style}>
      {shadow && (
        <div
          aria-hidden="true"
          className={`${styles.shadow} ${shapeClass} ${styles[`shadow_${shadowColor}`]}`}
        />
      )}
      {outline ? (
        <div className={`${styles.outerBlack} ${shapeClass}`}>
          <div className={`${styles.outerWhite} ${shapeClass}`}>
            <div className={`${styles.inner} ${shapeClass} ${styles[`fill_${fill}`]}`}>
              {children}
            </div>
          </div>
        </div>
      ) : (
        <div className={`${styles.inner} ${shapeClass} ${styles[`fill_${fill}`]}`}>
          {children}
        </div>
      )}
    </div>
  );
}
