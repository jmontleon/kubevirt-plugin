import React, { FC, MouseEventHandler, ReactNode } from 'react';

import { useKubevirtTranslation } from '@kubevirt-utils/hooks/useKubevirtTranslation';
import { Button, Popover, PopoverPosition } from '@patternfly/react-core';
import { HelpIcon } from '@patternfly/react-icons';

import './HelpTextIcon.scss';

type HelpTextIconProps = {
  bodyContent: ((hide: () => void) => ReactNode) | ReactNode;
  buttonAriaLabel?: string;
  className?: string;
  footerContent?: ReactNode;
  hasAutoWidth?: boolean;
  headerContent?: ReactNode;
  helpIconClassName?: string;
  onClick?: MouseEventHandler<HTMLSpanElement>;
  position?: PopoverPosition;
};

const HelpTextIcon: FC<HelpTextIconProps> = ({
  bodyContent,
  buttonAriaLabel,
  className,
  footerContent,
  hasAutoWidth,
  headerContent,
  helpIconClassName = '',
  onClick,
  position = PopoverPosition.top,
}) => {
  const { t } = useKubevirtTranslation();

  return (
    <Popover
      aria-label={t('Help')}
      bodyContent={bodyContent}
      className={className}
      footerContent={footerContent}
      hasAutoWidth={hasAutoWidth}
      headerContent={headerContent}
      position={position}
    >
      <Button
        icon={
          <span className={helpIconClassName} onClick={onClick}>
            <HelpIcon className="help-icon" />
          </span>
        }
        aria-label={buttonAriaLabel ?? t('Help')}
        hasNoPadding
        isInline
        variant="plain"
      />
    </Popover>
  );
};

export default HelpTextIcon;
