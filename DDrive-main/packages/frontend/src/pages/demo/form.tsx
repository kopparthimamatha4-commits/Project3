import React, { useState } from 'react';
import { FormField } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';

const FormDemoPage: React.FC = () => {
    const [values, setValues] = useState({ fullName: '', email: '' });
    const [errors, setErrors] = useState<{ fullName?: string; email?: string }>({});
    const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error'; message?: string }>({
        type: 'idle'
    });

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setValues((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: undefined }));
        setStatus({ type: 'idle' });
    };

    const validate = () => {
        const nextErrors: typeof errors = {};

        if (!values.fullName.trim()) {
            nextErrors.fullName = 'Full name is required.';
        }

        if (!values.email.trim()) {
            nextErrors.email = 'Email is required.';
        } else if (!/^[\w-.]+@([\w-]+\.)+[a-z]{2,}$/i.test(values.email)) {
            nextErrors.email = 'Enter a valid email address.';
        }

        return nextErrors;
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const validationErrors = validate();

        if (Object.keys(validationErrors).length) {
            setErrors(validationErrors);
            setStatus({ type: 'error', message: 'Please fix the errors above.' });
            return;
        }

        setStatus({ type: 'success', message: 'Form submitted successfully!' });
    };

    return (
        <div 
            className="min-h-screen py-10 px-4"
            style={{ backgroundColor: '#F4F4F4' }}
        >
            <div 
                className="mx-auto max-w-md rounded-lg p-8 shadow-lg"
                style={{ backgroundColor: '#FFFFFF' }}
            >
                <h1 
                    className="text-2xl font-semibold mb-2"
                    style={{ color: '#1A3A86' }}
                >
                    Form Components Demo
                </h1>
                <p 
                    className="mb-6 text-sm"
                    style={{ color: '#333333' }}
                >
                    Simple validation using the new Input + FormField components.
                </p>

                <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                    <FormField
                        name="fullName"
                        label="Full Name"
                        placeholder="Alex Rider"
                        value={values.fullName}
                        onChange={handleChange}
                        error={errors.fullName}
                        helperText="Use the same name as your ID."
                        autoComplete="name"
                    />

                    <FormField
                        name="email"
                        type="email"
                        label="Email Address"
                        placeholder="alex@example.com"
                        value={values.email}
                        onChange={handleChange}
                        error={errors.email}
                        helperText="We'll only use this to contact you."
                        autoComplete="email"
                    />

                    <Button type="submit" variant="primary" className="w-full">
                        Submit
                    </Button>

                    {status.type !== 'idle' && status.message && (
                        <div
                            className="rounded-lg px-4 py-3 text-sm font-medium"
                            style={{
                                backgroundColor: status.type === 'success' ? '#D1FAE5' : '#FEE2E2',
                                color: status.type === 'success' ? '#065F46' : '#991B1B'
                            }}
                        >
                            {status.message}
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
};

export default FormDemoPage;