import { httpClient } from './httpClient';
import type { UpdateUserRequest } from './types';

export async function updateUser(
    request: UpdateUserRequest,
    signal?: AbortSignal,
): Promise<void> {
    await httpClient.put('/users', request, { signal });
}
