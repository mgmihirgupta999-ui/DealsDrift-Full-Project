import React from 'react';

export function Button({ children, ...props }) {
  return <button {...props} className='px-4 py-2 bg-purple-600 text-white rounded-lg'>{children}</button>;
}