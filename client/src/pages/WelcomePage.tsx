import {Button, Card, FieldError, Input, Label, TextField, Typography} from "@heroui/react"

export function WelcomePage() {
    const isEditMode = false;

    return (
        <main className="min-h-screen w-full flex flex-col items-center justify-center p-6 bg-[url(./assets/welcome-bg.jpg)]">
            {!isEditMode && (
                <div className="h-full align-middle justify-center p-10 text-accent absolute left-0.5">
                    <Typography.Heading weight="semibold" className="inline-block font-bold uppercase tracking-wider text-accent-foreground drop-shadow-[0_1px_2px_rgba(15,23,42,2.0)]" align="center">
                        DrawCoop
                    </Typography.Heading>
                    <Typography.Paragraph className="text-xl text-accent-foreground drop-shadow-[0_1px_2px_rgba(15,23,42,2.0)]">
                                Real-time collaborative whiteboard for quick sketching and visual teamwork.
                    </Typography.Paragraph>
                </div>
            )}
            <Card className="w-full max-w-md shadow-md">
                <Card.Header className="flex flex-col gap-2 pb-2">
                    < Card.Title className="text-2xl font-bold tracking-tight self-center">
                        {isEditMode ? 'Enter your new nickname' : 'Enter your nickname'}
                    </Card.Title>
                </Card.Header>

                <Card.Content>
                    <form noValidate className="flex flex-col gap-5">
                        <TextField name="nickname" isInvalid={false}>
                            <Label>Nickname</Label>
                            <Input
                            placeholder="e.g. Alex"
                            autoComplete="off"
                            autoFocus
                            />
                            <FieldError/>
                        </TextField>

                        <div className="flex flex-col gap-2.5">
                            <Button type="submit" variant="primary" className="shadow-3xl w-full">
                                {isEditMode ? 'Update nickname': 'Save nickname'}
                            </Button>

                            {isEditMode && (
                                <Button type="button" variant="ghost" className="w-full">
                                    Back
                                </Button>
                            )}
                        </div>
                    </form>
                </Card.Content>
            </Card>
        </main>
    )
}