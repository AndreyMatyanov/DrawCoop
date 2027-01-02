import {
    Button,
    Card,
    FieldError,
    Input,
    Label,
    TextField,
    Typography,
    useLocale,
} from '@heroui/react';
import { getNicknameError, useIdentity } from '../context/useIdentity';
import { useLocation, useNavigate } from 'react-router';
import { useState, type FormEvent } from 'react';
import { resolveSafeReturnPath } from './resolveReturnPath';

export function WelcomePage() {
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
        if (!isTouched) {
            setIsTouched(true);
        }
        if (submitError !== null) {
            setSubmitError(null);
        }
    };

    const handleBack = (): void => {
        if (window.history.length > 1) {
            navigate(-1);
        } else {
            navigate('/boards', { replace: true });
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
            if (isEditMode) {
                await updateNickname(nickname);
            } else {
                await registerNewIdentity(nickname);
            }
            navigate(returnPath, { replace: true });
        } catch (error) {
            const fallback = 'Failed to save nickname. Please, try later.';
            setSubmitError(error instanceof Error ? error.message : fallback);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="min-h-screen w-full flex flex-col items-center justify-center p-6 bg-[url(./assets/welcome-bg.jpg)]">
            {!isEditMode && (
                <div className="h-full align-middle justify-center p-10 text-accent absolute left-0.5">
                    <Typography.Heading
                        weight="semibold"
                        className="inline-block font-bold uppercase tracking-wider text-accent-foreground drop-shadow-[0_1px_2px_rgba(15,23,42,2.0)]"
                        align="center"
                    >
                        DrawCoop
                    </Typography.Heading>
                    <Typography.Paragraph className="text-xl text-accent-foreground drop-shadow-[0_1px_2px_rgba(15,23,42,2.0)]">
                        Real-time collaborative whiteboard for quick sketching
                        and visual teamwork.
                    </Typography.Paragraph>
                </div>
            )}
            <Card className="w-full max-w-md shadow-md">
                <Card.Header className="flex flex-col gap-2 pb-2">
                    <Card.Title className="text-2xl font-bold tracking-tight self-center">
                        {isEditMode
                            ? 'Enter your new nickname'
                            : 'Enter your nickname'}
                    </Card.Title>
                </Card.Header>

                <Card.Content>
                    <form
                        noValidate
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-5"
                    >
                        <TextField
                            name="nickname"
                            value={nickname}
                            onChange={handleNicknameChange}
                            isInvalid={showValidationError}
                            isDisabled={isSubmitting}
                        >
                            <Label>Nickname</Label>
                            <Input
                                placeholder="e.g. Alex"
                                autoComplete="off"
                                autoFocus
                            />
                            {showValidationError && (
                                <FieldError>{validationError}</FieldError>
                            )}
                        </TextField>

                        {submitError !== null && (
                            <div
                                role="alert"
                                className="rounded-lg border border-danger-200 bg-danger-50 px-4 py-3 text-sm text-danger-700"
                            >
                                {submitError}
                            </div>
                        )}
                        <div className="flex flex-col gap-2.5">
                            <Button
                                type="submit"
                                variant="primary"
                                className="shadow-3xl w-full"
                                isDisabled={isSubmitDisabled}
                            >
                                {isEditMode
                                    ? 'Update nickname'
                                    : 'Save nickname'}
                            </Button>

                            {isEditMode && (
                                <Button
                                    type="button"
                                    variant="ghost"
                                    className="w-full"
                                    isDisabled={isSubmitting}
                                    onPress={handleBack}
                                >
                                    Back
                                </Button>
                            )}
                        </div>
                    </form>
                </Card.Content>
            </Card>
        </main>
    );
}
