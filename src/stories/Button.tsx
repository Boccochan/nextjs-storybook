export interface ButtonProps {
  /** Is this the principal call to action on the page? */
  primary?: boolean;
  /** What background color to use */
  backgroundColor?: string;
  /** How large should the button be? */
  size?: 'small' | 'medium' | 'large';
  /** Button contents */
  label: string;
  /** Optional click handler */
  onClick?: () => void;
}

/** Primary UI component for user interaction */
export const Button = ({
  primary = false,
  size = 'medium',
  backgroundColor,
  label,
  ...props
}: ButtonProps) => {
  return (
    <button type="button" {...props}>
      {label}
      <style jsx>{`
        button {
          display: inline-block;
          cursor: pointer;
          border: 0;
          border-radius: 3em;
          font-weight: 700;
          line-height: 1;
          font-family: 'Nunito Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;
          background-color: ${backgroundColor || (primary ? '#555ab9' : 'transparent')};
          color: ${primary ? 'white' : '#333'};
          box-shadow: ${primary ? 'none' : 'rgba(0, 0, 0, 0.15) 0px 0px 0px 1px inset'};
          padding: ${size === 'small' ? '10px 16px' : size === 'large' ? '12px 24px' : '11px 20px'};
          font-size: ${size === 'small' ? '12px' : size === 'large' ? '16px' : '14px'};
        }
        button:hover {
          opacity: 0.9;
        }
        button:active {
          transform: translateY(1px);
        }
      `}</style>
    </button>
  );
};
