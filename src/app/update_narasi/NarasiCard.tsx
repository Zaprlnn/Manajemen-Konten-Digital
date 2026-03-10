'use client';

import Image from 'next/image';
import React from 'react';

interface NarasiCardProps {
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'rejected' | 'done';
  imageUrl?: string;
}

const statusColorMap = {
  pending: 'bg-yellow-100 text-yellow-700',
  'in-progress': 'bg-blue-100 text-blue-700',
  rejected: 'bg-red-100 text-red-700',
  done: 'bg-green-100 text-green-700',
};

const NarasiCard: React.FC<NarasiCardProps> = ({ title, description, status, imageUrl }) => {
  return (
    <div className="flex items-start gap-4 p-4 border rounded-lg bg-white shadow-sm">
      <div className="w-16 h-16 relative flex-shrink-0">
        <Image
          src={imageUrl || '/Sinar.png'}
          alt="Logo"
          fill
          className="rounded object-cover"
        />
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
          <span className={`text-xs px-2 py-1 rounded ${statusColorMap[status]}`}>
            {status.replace('-', ' ').toUpperCase()}
          </span>
        </div>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
  );
};

export default NarasiCard;