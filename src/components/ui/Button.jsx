const Button = ({
  children,
  href,
  variant = 'primary',
  size = 'normal',
  className = '',
  onClick,
  ...props
}) => {
  const classes = `btn btn-${variant} ${size === 'small' ? 'small' : ''} ${className}`.trim();

  if (href) {
    return (
      <a className={classes} href={href} onClick={onClick} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  );
};

export default Button;
