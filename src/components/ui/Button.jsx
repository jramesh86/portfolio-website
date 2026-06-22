const Button = ({ children, href, variant = 'primary', size = 'normal', className = '' }) => {
  const classes = `btn btn-${variant} ${size === 'small' ? 'small' : ''} ${className}`.trim();

  if (href) {
    return (
      <a className={classes} href={href}>
        {children}
      </a>
    );
  }

  return <button className={classes}>{children}</button>;
};

export default Button;
