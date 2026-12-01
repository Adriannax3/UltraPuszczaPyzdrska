import React from 'react';
import { theme } from 'antd';

export const ICON_GREEN = '#4f7d2c';

/**
 * Okrągła plakietka z ikoną (Lucide z react-icons/lu) w kolorze motywu.
 */
const IconBadge = ({ icon: Icon, size = 40, style }) => {
  const { token } = theme.useToken();

  return (
    <span
      aria-hidden="true"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        width: size,
        height: size,
        borderRadius: '50%',
        background: token.colorPrimaryBg,
        color: ICON_GREEN,
        fontSize: Math.round(size * 0.5),
        ...style,
      }}
    >
      <Icon />
    </span>
  );
};

export default IconBadge;
