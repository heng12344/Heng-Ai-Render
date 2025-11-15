import React, { ReactNode } from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: string[];
}

export const Select: React.FC<SelectProps> = ({ label, options, ...props }) => (
  <div className="w-full">
    <label className="block mb-2 text-sm font-medium text-text-light dark:text-text-dark">{label}</label>
    <select
      {...props}
      className="bg-card-light border border-border-light text-text-light text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5 dark:bg-card-dark dark:border-border-dark dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-dark dark:focus:border-primary-dark"
    >
      {options.map((option) => (
        <option key={option} value={option}>{option}</option>
      ))}
    </select>
  </div>
);

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ children, isLoading = false, ...props }) => (
  <button
    {...props}
    disabled={isLoading || props.disabled}
    className="w-full text-white bg-primary hover:bg-primary-hover focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-primary-dark dark:hover:bg-primary-dark-hover dark:focus:ring-blue-800 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
  >
    {isLoading ? (
      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
    ) : null}
    {children}
  </button>
);

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const Input: React.FC<InputProps> = ({ label, ...props }) => (
  <div className="w-full">
    <label className="block mb-2 text-sm font-medium text-text-light dark:text-text-dark">{label}</label>
    <input
      {...props}
      className="bg-card-light border border-border-light text-text-light text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5 dark:bg-card-dark dark:border-border-dark dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-dark dark:focus:border-primary-dark"
    />
  </div>
);


// FIX: Updated CardProps to extend React.HTMLAttributes<HTMLDivElement> to allow passing standard div props like onClick.
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
}

export const Card: React.FC<CardProps> = ({ children, className, ...props }) => (
    <div {...props} className={`bg-card-light dark:bg-card-dark p-6 rounded-xl shadow-md ${className}`}>
        {children}
    </div>
);

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export const TextArea: React.FC<TextAreaProps> = ({ label, ...props }) => (
  <div className="w-full">
    <label className="block mb-2 text-sm font-medium text-text-light dark:text-text-dark">{label}</label>
    <textarea
      {...props}
      rows={4}
      className="bg-card-light border border-border-light text-text-light text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5 dark:bg-card-dark dark:border-border-dark dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-dark dark:focus:border-primary-dark"
    />
  </div>
);

interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  value: number | string;
  min: number;
  max: number;
  step?: number;
  displayValue?: string;
}

export const Slider: React.FC<SliderProps> = ({ label, value, min, max, step = 1, displayValue, ...props }) => (
  <div className="w-full">
    <div className="flex justify-between items-center mb-1">
      <label className="block text-sm font-medium text-text-light dark:text-text-dark">{label}</label>
      <span className="text-sm text-text-muted-light dark:text-text-muted-dark">{displayValue || value}</span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      {...props}
      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-primary dark:accent-primary-dark"
    />
  </div>
);