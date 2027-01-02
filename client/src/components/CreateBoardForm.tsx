import { useNavigate } from 'react-router';
import { useCreateBoardMutation } from '../hooks/useCreateBoardMutation';
import { useState, type FormEvent } from 'react';
import {
    getBoardNameError,
} from '../validation/boardValidation';
import { Button, FieldError, Input, Spinner, TextField } from '@heroui/react';
import { ROUTES } from '../constants/routes';
import { useIdentity } from '../context/useIdentity';

function toCreateErrorMessage(error: unknown): string {
    return error instanceof Error
        ? error.message
        : 'Failed to create board. Please try again';
}

export function CreateBoardForm() {
    const navigate = useNavigate();
    const { registrationStatus, registrationError, retryRegistration } =
        useIdentity();
    const { mutateAsync, isPending } = useCreateBoardMutation();

    const [name, setName] = useState('');
    const [isTouched, setIsTouched] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    const isProfileReady = registrationStatus === 'registered';
    const validationError = getBoardNameError(name);
    const showValidationError = isTouched && validationError !== null;
    const isSubmitDisabled =
        !isProfileReady || isPending || validationError !== null;

    const handleNameChange = (value: string): void => {
        setName(value);
        if (!isTouched) {
            setIsTouched(true);
        }
        if (submitError !== null) {
            setSubmitError(null);
        }
    };

    const handleSubmit = async (
        event: FormEvent<HTMLFormElement>,
    ): Promise<void> => {
        event.preventDefault();
        setIsTouched(true);
        if (!isProfileReady || validationError !== null) {
            return;
        }

        setSubmitError(null);
        try {
            const created = await mutateAsync(name);
            navigate(ROUTES.board(created.id));
        } catch (error) {
            setSubmitError(toCreateErrorMessage(error));
        }
    };

    return (
        <form
            noValidate
            onSubmit={handleSubmit}
            className="flex flex-col gap-3"
        >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                <TextField
                    name="boardName"
                    value={name}
                    onChange={handleNameChange}
                    isInvalid={showValidationError}
                    isDisabled={isPending}
                    className="flex-1"
                >
                    <Input placeholder="New board name..." autoComplete="off" />
                    {showValidationError && (
                        <FieldError>{validationError}</FieldError>
                    )}
                </TextField>
                <Button
                    type="submit"
                    variant="primary"
                    isDisabled={isSubmitDisabled}
                    className="sm:w-auto w-full shrink-0 font-semibold"
                >
                    {isPending && <Spinner size="sm" color="current" />}
                    Create board
                </Button>
            </div>

            {registrationStatus === 'syncing' && (
                <p className="flex items-center gap-2 text-xs text-slate-500">
                    <Spinner size="sm" color="current" />
                    Syncing your profile…
                </p>
            )}

            {registrationStatus === 'error' && (
                <div className="flex flex-col gap-2 rounded-lg border border-warning-200 bg-warning-50 px-4 py-2.5 text-sm text-warning-900 sm:flex-row sm:items-center sm:justify-between">
                    <span>
                        <span className="font-semibold">
                            Cannot create a board yet:
                        </span>{' '}
                        {registrationError ?? 'Profile sync failed.'}
                    </span>
                    <Button
                        size="sm"
                        variant="secondary"
                        onPress={retryRegistration}
                        className="shrink-0"
                    >
                        Retry sync
                    </Button>
                </div>
            )}

            {submitError !== null && (
                <div
                    role="alert"
                    className="rounded-lg border border-danger-200 bg-danger-50 px-4 py-2.5 text-sm text-danger-700"
                >
                    {submitError}
                </div>
            )}
        </form>
    );
}
