import React from 'react';
import styles from './WiFiLoader.module.css';

interface WiFiLoaderProps {
    text?: string;
    className?: string;
    onClick?: () => void;
}

const WiFiLoader: React.FC<WiFiLoaderProps> = ({ text = "Finding requests...", className = "", onClick }) => {
    return (
        <div
            className={`flex flex-col items-center justify-center ${className}`}
            onClick={onClick}
            style={{
                // @ts-ignore
                '--back-color': '#e2e8f0', // slate-200
                '--front-color': '#10b981', // emerald-500
                '--text-color': '#cbd5e1', // slate-400
            } as React.CSSProperties}
        >
            <div className={styles.wifiLoader}>
                <svg className={styles.circleOuter} viewBox="0 0 86 86">
                    <circle className={styles.back} cx={43} cy={43} r={40} />
                    <circle className={styles.front} cx={43} cy={43} r={40} />
                    <circle className="new" cx={43} cy={43} r={40} />
                </svg>
                <svg className={styles.circleMiddle} viewBox="0 0 60 60">
                    <circle className={styles.back} cx={30} cy={30} r={27} />
                    <circle className={styles.front} cx={30} cy={30} r={27} />
                </svg>
                <svg className={styles.circleInner} viewBox="0 0 34 34">
                    <circle className={styles.back} cx={17} cy={17} r={14} />
                    <circle className={styles.front} cx={17} cy={17} r={14} />
                </svg>
                <div className={styles.text} data-text={text} />
            </div>
        </div>
    );
};

export default WiFiLoader;
