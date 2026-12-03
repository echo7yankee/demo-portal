import { useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { signUp } from '../auth/account';
import { validateSignUp, type SignUpErrors, type SignUpField } from '../auth/validation';
import './SignUpPage.css';

const FIELD_ORDER: SignUpField[] = ['firstName', 'email', 'password'];

interface TextFieldProps {
  id: string;
  name: SignUpField;
  label: string;
  type: 'text' | 'email' | 'password';
  autoComplete: string;
  placeholder?: string;
  helper?: string;
  error?: string;
  inputRef: (element: HTMLInputElement | null) => void;
}

function TextField({
  id,
  name,
  label,
  type,
  autoComplete,
  placeholder,
  helper,
  error,
  inputRef,
}: TextFieldProps) {
  // The error replaces the helper text (artboard 02).
  const message = error ?? helper;
  const messageId = error ? `${id}-error` : `${id}-help`;

  return (
    <div className="signup-field">
      <label className="signup-label" htmlFor={id}>
        {label}
      </label>
      <input
        ref={inputRef}
        className="signup-input"
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? messageId : undefined}
      />
      {message && (
        <p id={messageId} className={error ? 'signup-error' : 'signup-helper'}>
          {message}
        </p>
      )}
    </div>
  );
}

export function SignUpPage() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState<SignUpErrors>({});
  const [banner, setBanner] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const inputs = useRef<Partial<Record<SignUpField, HTMLInputElement | null>>>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) {
      return;
    }

    const data = new FormData(event.currentTarget);
    const input = {
      firstName: String(data.get('firstName') ?? ''),
      email: String(data.get('email') ?? ''),
      password: String(data.get('password') ?? ''),
    };

    setBanner(null);
    const fieldErrors = validateSignUp(input);
    setErrors(fieldErrors);

    const firstInvalid = FIELD_ORDER.find((field) => fieldErrors[field]);
    if (firstInvalid) {
      inputs.current[firstInvalid]?.focus();
      return;
    }

    setSubmitting(true);
    const result = await signUp(input);
    setSubmitting(false);

    if (result.ok) {
      void navigate('/welcome');
    } else {
      setBanner(result.error);
    }
  }

  return (
    <div className="signup-page">
      <form className="signup-card" noValidate onSubmit={(event) => void handleSubmit(event)}>
        <div className="signup-header">
          <p className="signup-product">Demo Portal</p>
          <h1 className="signup-heading">Create your account</h1>
        </div>

        {banner && (
          <div className="signup-banner" role="alert">
            {banner}
          </div>
        )}

        <TextField
          id="first-name"
          name="firstName"
          label="First name"
          type="text"
          autoComplete="given-name"
          error={errors.firstName}
          inputRef={(element) => {
            inputs.current.firstName = element;
          }}
        />
        <TextField
          id="email"
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="name@example.test"
          error={errors.email}
          inputRef={(element) => {
            inputs.current.email = element;
          }}
        />
        <TextField
          id="password"
          name="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          helper="At least 8 characters"
          error={errors.password}
          inputRef={(element) => {
            inputs.current.password = element;
          }}
        />

        <button className="signup-button" type="submit" disabled={submitting}>
          Create account
        </button>
      </form>
    </div>
  );
}
