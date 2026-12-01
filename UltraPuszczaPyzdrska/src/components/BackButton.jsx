import React from 'react';
import { Button, theme } from 'antd';
import { useNavigate } from 'react-router-dom';
import { LuArrowLeft } from 'react-icons/lu';

const BackButton = () => {
  const { token } = theme.useToken();
  const navigate = useNavigate();

  return (
    <Button
      type="text"
      onClick={() => navigate(-1)}
      style={{
        backgroundColor: token.colorPrimary,
        color: '#fff',
        border: 'none',
        width: 150,
        padding: 20,
        borderRadius: 12,
        marginBottom: 20,
        boxShadow: 'none',
        outline: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.filter = 'brightness(0.9)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.filter = 'none';
      }}
    >
      <LuArrowLeft aria-hidden="true" /> Powrót
    </Button>
  );
};

export default BackButton;
