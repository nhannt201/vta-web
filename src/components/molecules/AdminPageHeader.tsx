'use client';
import React, { ReactNode } from 'react';
import Button from '@/components/atoms/Button';

interface AdminPageHeaderProps {
  title: string;
  actionButtons?: {
    label: string;
    icon?: ReactNode;
    href?: string;
    onClick?:
    | (() => void)
    | ((
      e?:
        | React.MouseEvent<HTMLButtonElement>
        | React.FormEvent<HTMLFormElement>
        | undefined,
    ) => void);
    variant?: 'primary' | 'secondary' | 'outline' | 'text' | 'danger';
    loading?: boolean;
    disabled?: boolean; // Control whether button is enabled or disabled
  }[];
}

const AdminPageHeader: React.FC<AdminPageHeaderProps> = ({
  title,
  actionButtons = [],
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
      <h1 className="text-xl md:text-2xl font-bold text-gray-800">{title}</h1>
      <div className="flex flex-col sm:flex-row gap-2">
        {actionButtons.map((button, index) => (
          <Button
            key={index}
            variant={button.variant || 'primary'}
            className="inline-flex items-center justify-center w-full sm:w-auto"
            href={button.href}
            onClick={() => {
              if (button.onClick) {
                button.onClick();
              }
            }}
            loading={button.loading}
            disabled={button.disabled} // Pass the disabled state to the Button
          >
            <div className="flex items-center">
              {button.icon && <div className="mr-2">{button.icon}</div>}
              <span className="text-sm md:text-base">{button.label}</span>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default AdminPageHeader;
