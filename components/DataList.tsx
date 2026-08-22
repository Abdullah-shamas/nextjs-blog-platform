import React from 'react';

// Generic Props Interface jahan T koi bhi data type ho sakti hai
interface DataListProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  emptyMessage?: string;
  className?: string;
}

export function DataList<T>({
  items,
  renderItem,
  emptyMessage = 'No items found.',
  className = '',
}: DataListProps<T>) {
  if (!items || items.length === 0) {
    return <p className="no-results">{emptyMessage}</p>;
  }

  return (
    <div className={className}>
      {items.map((item, index) => renderItem(item, index))}
    </div>
  );
}