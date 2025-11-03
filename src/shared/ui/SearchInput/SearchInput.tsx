import { useState, useEffect } from 'react';
import { TextField, InputAdornment, IconButton } from '@mui/material';
import { ClearIcon } from '../../assets/icons/ClearIcon.tsx';

interface SearchInputProps {
    label?: string;
    placeholder?: string;
    value?: string;
    onChange: (value: string) => void;
    debounceDelay?: number;
}

export const SearchInput = ({
                                label = 'Пошук',
                                placeholder = 'Ім’я користувача...',
                                value = '',
                                onChange,
                                debounceDelay = 300,
                            }: SearchInputProps) => {
    const [internalValue, setInternalValue] = useState(value);

    useEffect(() => {
        const timeout = setTimeout(() => {
            onChange(internalValue.trim());
        }, debounceDelay);

        return () => clearTimeout(timeout);
    }, [internalValue, debounceDelay, onChange]);

    const handleClear = () => {
        setInternalValue('');
        onChange('');
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInternalValue(e.target.value);
    };

    return (
        <TextField
            fullWidth
            size="small"
            variant="outlined"
            label={label}
            placeholder={placeholder}
            value={internalValue}
            onChange={handleChange}
            InputProps={{
                endAdornment: internalValue && (
                    <InputAdornment position="end">
                        <IconButton onClick={handleClear} size="small">
                            <ClearIcon color={'black'} />
                        </IconButton>
                    </InputAdornment>
                ),
            }}
            sx={{
                maxWidth: '300px',
                width: '100%',
                '& .MuiOutlinedInput-root': {
                    backgroundColor: '#fff',
                    borderRadius: 1,
                },
            }}
        />
    );
};
