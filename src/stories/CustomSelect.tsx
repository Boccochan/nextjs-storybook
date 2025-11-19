import * as Select from '@radix-ui/react-select';
import React, { forwardRef } from 'react';
import { ChevronDownIcon, CheckIcon } from '@radix-ui/react-icons';

export interface SelectOption {
  name: string;
  value: string;
}

export interface CustomSelectProps
  extends Omit<React.ComponentPropsWithoutRef<typeof Select.Root>, 'children'> {
  /** オプションのリスト */
  options: SelectOption[];
  /** プレースホルダーテキスト */
  placeholder?: string;
  /** ラベルテキスト */
  label?: string;
  /** disabled状態 */
  disabled?: boolean;
  /** required状態 */
  required?: boolean;
  /** name属性（フォーム用） */
  name?: string;
  /** className */
  className?: string;
}

export const CustomSelect = forwardRef<HTMLButtonElement, CustomSelectProps>(
  (
    {
      options,
      placeholder = '選択してください',
      label,
      disabled = false,
      required = false,
      name,
      className,
      value,
      onValueChange,
      defaultValue,
      ...props
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false);
    const [isMobile, setIsMobile] = React.useState(false);

    React.useEffect(() => {
      const checkMobile = () => {
        setIsMobile(window.innerWidth <= 640);
      };
      checkMobile();
      window.addEventListener('resize', checkMobile);
      return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const handleOpenChange = (newOpen: boolean) => {
      setOpen(newOpen);
      if (props.onOpenChange) {
        props.onOpenChange(newOpen);
      }
    };

    const handleOverlayClick = () => {
      if (open) {
        handleOpenChange(false);
      }
    };

    return (
      <div className={`custom-select-wrapper ${className || ''}`}>
        {label && (
          <label htmlFor={name} className="select-label">
            {label}
            {required && <span className="required-mark">*</span>}
          </label>
        )}
        <Select.Root
          value={value}
          onValueChange={onValueChange}
          defaultValue={defaultValue}
          disabled={disabled}
          required={required}
          open={open}
          onOpenChange={handleOpenChange}
          {...props}
        >
          <Select.Trigger ref={ref} className="select-trigger" id={name} aria-label={label || name}>
            <Select.Value placeholder={placeholder} />
            <Select.Icon className="select-icon">
              <ChevronDownIcon />
            </Select.Icon>
          </Select.Trigger>

          <Select.Portal>
            <Select.Content 
              className="select-content" 
              position={isMobile ? undefined : "popper"}
            >
              <Select.Viewport className="select-viewport">
                {options.map((option) => (
                  <Select.Item
                    key={option.value}
                    className="select-item"
                    value={option.value}
                  >
                    <Select.ItemText>{option.name}</Select.ItemText>
                    <Select.ItemIndicator className="select-item-indicator">
                      <CheckIcon />
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
        {open && <div className="select-overlay" onClick={handleOverlayClick}></div>}

        <style jsx global>{selectStyles}</style>
      </div>
    );
  }
);

CustomSelect.displayName = 'CustomSelect';

const selectStyles = `
  /* 親コンテナの中央配置 */
  .custom-select-wrapper {
    width: 100%;
    max-width: 100%;
    display: flex;
    justify-content: center;
    box-sizing: border-box;
  }

  @media (max-width: 640px) {
    .custom-select-wrapper {
      width: 100%;
      max-width: 100%;
      display: flex;
      justify-content: center;
      padding: 0 16px;
      box-sizing: border-box;
    }
  }

  .select-label {
    display: block;
    font-size: 14px;
    font-weight: 500;
    color: #333;
    margin-bottom: 8px;
  }

  .required-mark {
    color: #ef4444;
    margin-left: 4px;
  }

  .select-trigger {
    all: unset;
    display: inline-flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    max-width: 100%;
    min-width: 200px;
    padding: 12px 16px;
    font-size: 14px;
    line-height: 1;
    background-color: white;
    color: #333;
    border: 1px solid #d1d5db;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.2s ease;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
    box-sizing: border-box;
  }

  @media (max-width: 640px) {
    .select-trigger {
      width: 100%;
      max-width: 100%;
      min-width: 200px;
      box-sizing: border-box;
    }
  }

  .select-trigger:hover:not(:disabled) {
    border-color: #9ca3af;
    box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.1);
  }

  .select-trigger:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  .select-trigger:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    background-color: #f9fafb;
  }

  .select-trigger[data-placeholder] {
    color: #9ca3af;
  }

  .select-icon {
    color: #6b7280;
    transition: transform 0.2s ease;
  }

  .select-trigger[data-state='open'] .select-icon {
    transform: rotate(180deg);
  }

  .select-overlay {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(44, 44, 44, 0.5);
    z-index: 9998;
    animation: overlayFadeIn 0.15s ease-out;
  }

  @keyframes overlayFadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .select-content {
    overflow: hidden;
    background-color: white;
    border-radius: 6px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
      0 2px 4px -1px rgba(0, 0, 0, 0.06);
    border: 1px solid #e5e7eb;
    z-index: 50;
    min-width: var(--radix-select-trigger-width);
    max-height: 300px;
    animation: fadeIn 0.15s ease-out;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-4px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .select-viewport {
    padding: 4px;
  }

  .select-item {
    all: unset;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 12px;
    font-size: 14px;
    line-height: 1.5;
    color: #333;
    border-radius: 4px;
    cursor: pointer;
    user-select: none;
    outline: none;
    position: relative;
    transition: background-color 0.15s ease;
  }

  .select-item[data-highlighted] {
    background-color: #f3f4f6;
    color: #111;
  }

  .select-item[data-state='checked'] {
    background-color: #eff6ff;
    color: #2563eb;
    font-weight: 500;
  }

  .select-item-indicator {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: #2563eb;
    margin-left: 8px;
  }

  /* 640px以下の場合のモーダルスタイル */
  @media (max-width: 640px) {
    .select-overlay {
      display: block;
    }

    .select-content {
      position: fixed !important;
      top: 50% !important;
      left: 50% !important;
      right: auto !important;
      bottom: auto !important;
      transform: translate(-50%, -50%) !important;
      margin: 0 !important;
      width: 100% !important;
      min-width: 200px !important;
      max-width: 100% !important;
      max-height: calc(100vh - 32px) !important;
      z-index: 9999 !important;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
        0 4px 6px -2px rgba(0, 0, 0, 0.05);
    }

    .select-content[data-state='closed'] {
      display: none;
    }

    /* Popper.jsが設定するインラインスタイルを上書き */
    .select-content[style] {
      position: fixed !important;
      top: 50% !important;
      left: 50% !important;
      right: auto !important;
      bottom: auto !important;
      transform: translate(-50%, -50%) !important;
      margin: 0 !important;
    }
  }
`;
