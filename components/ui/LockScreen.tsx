
import React, { useState } from 'react';
import { attemptUnlock } from '../../services/usageService';
import { Card, Button } from './CommonUI';
import { TelegramIcon, FacebookIcon, LockIcon } from '../icons/Icons';

interface LockScreenProps {
  onUnlock: () => void;
}

export const LockScreen: React.FC<LockScreenProps> = ({ onUnlock }) => {
    const [code, setCode] = useState('');
    const [error, setError] = useState('');

    const handleUnlock = () => {
        if (attemptUnlock(code)) {
            setError('');
            onUnlock();
        } else {
            setError('លេខកូដមិនត្រឹមត្រូវទេ។ សូមព្យាយាមម្តងទៀត។');
        }
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Enter') {
        handleUnlock();
      }
    };

    return (
        <div className="fixed inset-0 bg-background-dark/80 flex items-center justify-center z-50 backdrop-blur-sm p-4">
            <Card className="w-full max-w-md mx-auto p-8 text-center animate-fade-in">
                <h2 className="text-2xl font-bold text-text-light dark:text-text-dark mb-2">
                    ដោះសោដើម្បីប្រើប្រាស់គ្មានដែនកំណត់
                </h2>
                <p className="text-text-muted-light dark:text-text-muted-dark mb-6">
                    អ្នកបានប្រើអស់ការបង្កើតរូបភាពដោយឥតគិតថ្លៃសម្រាប់ថ្ងៃនេះហើយ។ <br/> ចុះឈ្មោះដោះសោរតម្លៃ <span className="font-bold text-primary dark:text-primary-dark">10$</span> ដើម្បីប្រើប្រាស់គ្រប់មុខងារទាំងអស់។
                </p>

                <div className="space-y-4 mb-6">
                    <a href="https://t.me/HeaTy9" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full px-4 py-2.5 text-sm font-medium rounded-lg bg-[#24A1DE] text-white hover:bg-[#1f8cbf] transition-colors">
                        <TelegramIcon />
                        ទាក់ទងខ្ញុំដើម្បីដោះសោរ (Telegram)
                    </a>
                    <a href="https://www.facebook.com/share/1D7FbCjD2W/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full px-4 py-2.5 text-sm font-medium rounded-lg bg-[#1877F2] text-white hover:bg-[#166fe5] transition-colors">
                        <FacebookIcon />
                        ទាក់ទងខ្ញុំដើម្បីដោះសោរ (Facebook)
                    </a>
                </div>

                <div className="relative my-6">
                    <hr className="border-border-light dark:border-border-dark" />
                    <span className="absolute left-1/2 -translate-x-1/2 -top-3 bg-card-light dark:bg-card-dark px-2 text-sm text-text-muted-light dark:text-text-muted-dark">ឬ</span>
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="unlock-code" className="text-sm font-medium text-text-light dark:text-text-dark text-left">
                        បញ្ចូលលេខកូដដោះសោរ
                    </label>
                    <div className="flex gap-2">
                        <input
                            id="unlock-code"
                            type="text"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="_ _ _ _ _ _"
                            className="w-full bg-card-light border border-border-light text-text-light text-sm rounded-lg focus:ring-primary focus:border-primary block p-2.5 dark:bg-card-dark dark:border-border-dark dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-dark dark:focus:border-primary-dark tracking-[.5em] text-center"
                        />
                        <button onClick={handleUnlock} className="px-4 py-2.5 bg-primary hover:bg-primary-hover text-white font-medium rounded-lg text-sm flex items-center justify-center dark:bg-primary-dark dark:hover:bg-primary-dark-hover" aria-label="Submit unlock code">
                            <LockIcon />
                        </button>
                    </div>
                    {error && <p className="text-red-500 text-xs mt-2 text-left">{error}</p>}
                </div>
            </Card>
        </div>
    );
};
