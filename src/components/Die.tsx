import React from "react";

interface DieProps {
    value: number;
    isHeld: boolean;
    hold: () => void;
    id: number;
}

const Die = ({ value, isHeld, hold }: DieProps) => {
    return (
        <button
            type="submit"
            className={`${isHeld ? `text-white bg-green-600 shadow-md -translate-y-1` : `bg-white shadow`} 
            border-2 w-12 h-12 flex justify-center rounded-lg items-center duration-500 
            hover:-translate-y-1 hover:bg-green-500 hover:shadow-md hover:text-white`}
            onClick={hold}
            aria-pressed={isHeld}
            aria-label={`Die with value ${value}, ${isHeld ? 'held' : 'not held'}`}
        >
            {value}
        </button>
    );
};

export default Die;
