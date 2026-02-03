import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'glass' | 'outline';
    hoverable?: boolean;
}

export function Card({ className, variant = 'default', hoverable = true, children, ...props }: CardProps) {
    const variants = {
        default: 'bg-white shadow-sm border border-slate-100',
        glass: 'glass-morphism',
        outline: 'bg-transparent border-2 border-slate-100',
    };

    return (
        <div
            className={cn(
                'rounded-2xl p-6 transition-all duration-300',
                variants[variant],
                hoverable && 'hover:shadow-xl hover:-translate-y-1 hover:border-indigo-100',
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
