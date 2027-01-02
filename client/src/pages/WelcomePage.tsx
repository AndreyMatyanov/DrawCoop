import {
    Button,
    Card,
    FieldError,
    Input,
    Label,
    TextField,
    Typography,
} from '@heroui/react';
import { useNicknameForm } from '../hooks/useNicknameForm';
import { WelcomeBrandBanner } from '../components/WelcomeBanner';

export function WelcomePage() {
    const {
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
    } = useNicknameForm();
    return (
        <main className="relative min-h-screen w-full flex flex-col items-center justify-center p-6 bg-[url(./assets/welcome-bg.jpg)] bg-cover bg-center bg-no-repeat">
            {!isEditMode && <WelcomeBrandBanner />}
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
