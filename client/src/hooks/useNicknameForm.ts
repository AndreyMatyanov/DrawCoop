import { useLocation, useNavigate } from 'react-router';
import { useIdentity } from '../context/useIdentity';
import { useState, type FormEvent } from 'react';
import { getNicknameError } from '../storage/identity';
import { resolveSafeReturnPath } from '../pages/resolveReturnPath';

function toSubmitErrorMessage(error: unknown): string {
    return error instanceof Error
        ? error.message
        : 'Failed to save nickname. Please, try later.';
}

export function useNicknameForm() {
    const { identity, registerNewIdentity, updateNickname } = useIdentity();
    const location = useLocation();
    const navigate = useNavigate();

    const [isEditMode] = useState(() => identity !== null);
    const [nickname, setNickname] = useState(() => identity?.name ?? '');
    const [isTouched, setIsTouched] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    const validationError = getNicknameError(nickname);
    const showValidationError = isTouched && validationError !== null;
    const isUnchanged =
        isEditMode && identity !== null && nickname.trim() === identity.name;
    const isSubmitDisabled =
        isSubmitting || validationError !== null || isUnchanged;
    const returnPath = resolveSafeReturnPath(location.state);

    const handleNicknameChange = (value: string): void => {
        setNickname(value);
        setIsTouched(true);
        setSubmitError(null);
    };

    const handleBack = (): void => {
        if (location.key !== 'default') {
            navigate(-1);
        } else {
            navigate('/boards', { replace: true });
        }
    };

    const persistNickname = async (): Promise<void> => {
        if (isEditMode) {
            await updateNickname(nickname);
        } else {
            await registerNewIdentity(nickname);
        }
    };

    const handleSubmit = async (
        event: FormEvent<HTMLFormElement>,
    ): Promise<void> => {
        event.preventDefault();
        setIsTouched(true);
        if (validationError !== null) {
            return;
        }

        setIsSubmitting(true);
        setSubmitError(null);
        try {
            await persistNickname();
            navigate(returnPath, { replace: true });
        } catch (error) {
            setSubmitError(toSubmitErrorMessage(error));
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        isEditMode,
        nickname,
        validationError,
        showValidationError,
        submitError,
        isSubmitting,
        isSubmitDisabled,
        handleNicknameChange,
        handleBack,
        handleSubmit,
    };
}
