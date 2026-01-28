import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { Home, Briefcase, Star, Clock, MapPin } from 'lucide-react';

export type SuggestionType = "home" | "work" | "favorite" | "recent";

export type Suggestion = {
    id: string;
    label: string;        // e.g. "Home", "Office", "Gym"
    description?: string; // e.g. full address or extra info
    type: SuggestionType; // controls which icon to show
};

export type SearchSuggestionsProps = {
    query: string;
    suggestions: Suggestion[];
    isOpen: boolean;
    onSelect: (suggestion: Suggestion) => void;
    className?: string;
};

export interface SearchSuggestionsRef {
    handleKeyDown: (e: React.KeyboardEvent) => void;
}

const SuggestionItem: React.FC<{
    suggestion: Suggestion;
    isActive: boolean;
    onClick: () => void;
    onMouseEnter: () => void;
}> = ({ suggestion, isActive, onClick, onMouseEnter }) => {

    const getIcon = (type: SuggestionType) => {
        switch (type) {
            case 'home': return <Home className="w-4 h-4" />;
            case 'work': return <Briefcase className="w-4 h-4" />;
            case 'favorite': return <Star className="w-4 h-4" />;
            case 'recent': return <Clock className="w-4 h-4" />;
            default: return <MapPin className="w-4 h-4" />;
        }
    };

    return (
        <div
            role="option"
            aria-selected={isActive}
            onClick={onClick}
            onMouseEnter={onMouseEnter}
            className={`
        flex items-start gap-3 px-3 py-2.5 cursor-pointer text-sm transition-colors duration-150
        ${isActive ? 'bg-blue-50' : 'hover:bg-slate-50'}
      `}
        >
            <div className={`
        flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-base
        ${isActive ? 'bg-blue-100' : 'bg-slate-100'}
      `}>
                {getIcon(suggestion.type)}
            </div>
            <div className="flex flex-col overflow-hidden">
                <span className={`font-medium truncate ${isActive ? 'text-blue-800' : 'text-slate-800'}`}>
                    {suggestion.label}
                </span>
                {suggestion.description && (
                    <span className="text-xs text-slate-500 truncate">
                        {suggestion.description}
                    </span>
                )}
            </div>
        </div>
    );
};

export const SearchSuggestions = forwardRef<SearchSuggestionsRef, SearchSuggestionsProps>(
    ({ query, suggestions, isOpen, onSelect, className = '' }, ref) => {
        const [activeIndex, setActiveIndex] = useState(-1);

        // Reset active index when suggestions change or close
        useEffect(() => {
            setActiveIndex(-1);
        }, [suggestions, isOpen]);

        useImperativeHandle(ref, () => ({
            handleKeyDown: (e: React.KeyboardEvent) => {
                if (!isOpen || suggestions.length === 0) return;

                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setActiveIndex(prev => (prev + 1) % suggestions.length);
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setActiveIndex(prev => (prev - 1 + suggestions.length) % suggestions.length);
                } else if (e.key === 'Enter' && activeIndex >= 0) {
                    e.preventDefault();
                    onSelect(suggestions[activeIndex]);
                }
            }
        }));

        if (!isOpen || suggestions.length === 0) return null;

        return (
            <div
                role="listbox"
                className={`
          absolute mt-2 w-full max-h-72 overflow-y-auto rounded-xl bg-white shadow-lg border border-slate-200 z-20
          transition ease-out duration-150 origin-top animate-fade-in
          ${className}
        `}
            >
                {suggestions.map((suggestion, index) => (
                    <SuggestionItem
                        key={suggestion.id}
                        suggestion={suggestion}
                        isActive={index === activeIndex}
                        onClick={() => onSelect(suggestion)}
                        onMouseEnter={() => setActiveIndex(index)}
                    />
                ))}

                {/* Empty state for no results if needed, though usually we return null */}
                {suggestions.length === 0 && query && (
                    <div className="px-4 py-3 text-sm text-slate-500 text-center">
                        No results found
                    </div>
                )}
            </div>
        );
    }
);

SearchSuggestions.displayName = 'SearchSuggestions';

// Example usage:
// const suggestionsRef = useRef<SearchSuggestionsRef>(null);
//
// <div className="relative w-full max-w-md">
//   <input
//     className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
//     value={query}
//     onChange={(e) => setQuery(e.target.value)}
//     onKeyDown={(e) => suggestionsRef.current?.handleKeyDown(e)}
//   />
//   <SearchSuggestions
//     ref={suggestionsRef}
//     query={query}
//     suggestions={mockSuggestions}
//     isOpen={isOpen}
//     onSelect={(s) => console.log("Selected suggestion:", s)}
//   />
// </div>
