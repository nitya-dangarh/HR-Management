import React from 'react'
import classNames from 'classnames'

export const NodeBase = ({ title, label, children }) => (
  <div
    className={classNames(
      'node-card',
      'shadow',
      'rounded',
      'border',
      'border-gray-200',
      'bg-white',
      'p-2',
    )}
    style={{ minWidth: 140 }}
  >
    <div className="text-xs text-gray-500 mb-1">{label}</div>
    <div className="font-semibold text-sm mb-1">{title}</div>
    {children}
  </div>
)

