<script setup lang="ts">
import { BaseConfirmationDialog } from '#components'
import { FetchError } from 'ofetch';

type DialogInstanceType = InstanceType<typeof BaseConfirmationDialog>;
type FormDataType = Required<UpdateProfileSchemaType>;

definePageMeta({
    middleware: 'authorized-user-only',
    title: 'Profile',
});

const { user, updateUser } = useAuth();
const { success, danger } = useNotifications();
const { errors, validateField, validateForm, setErrorsToFields } = useFormValidation();

const timeFieldProps: Intl.DateTimeFormatOptions & { class: string } = {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short',
    class: 'nexp-text-dark',
};

const formValidationConfig: IFormValidationConfig = {
    email: { schema: updateProfileSchema.shape.email },
    username: { schema: updateProfileSchema.shape.username },
};

const passwordValidationConfig: IFieldValidationConfig = {
    schema: deleteProfileSchema.shape.password,
};

const deleteConfirmationDialogId = 'deleteAccountConfirmation';
const deleteConfirmationDialog = useTemplateRef<DialogInstanceType>(deleteConfirmationDialogId);

/**
 * Initial form snapshot.
 * `Readonly` blocks property mutations, allowing only full `.value` replacement.
 *
 * @example
 * initialFormData.value = { email, username }; // allowed
 * initialFormData.value.email = 'new@mail.com'; // TS error
 */
const initialFormData = shallowRef<Readonly<FormDataType>>({
    email: '',
    username: '',
});

const formData = reactive({ ...initialFormData.value });

const isEmailEditable = ref(false);
const isUpdating = ref(false);
const isDeleting = ref(false);
const password = ref('');
const deleteConfirmationError = ref('');

const roleBadgeColor = computed(() => {
    const colors: Record<UserRoleType, 'orange' | 'blue' | 'violet' | 'green'> = {
        owner: 'blue',
        moderator: 'green',
        author: 'violet',
        guest: 'orange',
    };

    return user.value ? colors[user.value.role] : undefined;
});

const isUnchanged = computed(() => isShallowObjectEqual(initialFormData.value, formData));

const submitForm = async (event: Event) => {
    if (isUpdating.value) return;
    if (!validateForm(event, formValidationConfig)) return;

    isUpdating.value = true;

    try {
        const { email, username } = formData;

        const response = await $fetch('/api/v1/profile', {
            method: 'PATCH',
            body: {
                ...(isEmailEditable.value && { email }),
                username,
            },
        });

        isEmailEditable.value = false;

        updateUser(response.data);
        success('Your profile has been updated.', undefined, 4000);
    } catch (e) {
        if (e instanceof FetchError) {
            const msg = e.data?.message || e.message || 'Something went wrong';

            if (!e.status) {
                danger(msg);

                return;
            }

            const fieldErrors = e.data?.data;

            if (e.status === 422 && fieldErrors) {
                setErrorsToFields(fieldErrors);

                return;
            }

            danger(msg, `Error ${e.status}`);
        } else {
            console.error('Failed to update profile.', e);
        }
    } finally {
        isUpdating.value = false;
    }
};

const clearDeleteConfirmationError = () => deleteConfirmationError.value = '';
const clearPasswordError = () => errors.password = '';

const openDeleteConfirmation = () => {
    password.value = '';

    clearDeleteConfirmationError();
    clearPasswordError();
};

const closeDeleteConfirmation = () => {
    if (deleteConfirmationDialog.value) {
        deleteConfirmationDialog.value.dialog!.close();
    }
};

const closeDeleteConfirmationByAction = async (event: SubmitEvent) => {
    if (isDeleting.value) return;
    if (!(event.submitter instanceof HTMLButtonElement)) return;

    if (event.submitter.value === 'cancel') {
        closeDeleteConfirmation();

        return;
    }

    if (event.submitter.value !== 'confirm') return;
    // if (errors.password) return;

    clearDeleteConfirmationError();

    const validationResult = passwordValidationConfig.schema!.safeParse(password.value);

    if (!validationResult.success) {
        errors.password = validationResult.error.issues[0]!.message;

        return;
    }

    isDeleting.value = true;

    try {
        await $fetch('/api/v1/profile/delete', {
            method: 'POST',
            body: { password: password.value },
        });

        await navigateTo('/register');

        success(
            'Your account has been deleted. You\'re always welcome to come back anytime.',
            undefined,
            8000,
        );
    } catch (e) {
        if (e instanceof FetchError) {
            const fieldErrors = e.data?.data;

            if (e.status === 422 && fieldErrors) {
                setErrorsToFields(fieldErrors);

                return;
            }

            deleteConfirmationError.value = e.data?.message || e.message || 'An unexpected error occurred.';
        } else {
            console.error('Failed to delete account.', e);
        }
    } finally {
        isDeleting.value = false;
    }
};

watch(
    () => user.value && [user.value.email, user.value.username] as const,
    (values) => {
        if (!values) return;

        const [email, username] = values;

        formData.email = email;
        formData.username = username;

        initialFormData.value = { email, username };
    },
    { immediate: true },
);

watch(isEmailEditable, (value) => {
    if (value) return;
    if (errors.email) setErrorsToFields({ email: [''] });

    formData.email = initialFormData.value.email;
});
</script>

<template>
    <main v-if="user" class="page-form">
        <header class="nexp-mb-6">
            <h1 class="nexp-me-2">Profile</h1>
            <BaseChips :label="user.role" :color="roleBadgeColor" />
        </header>

        <form class="nexp-mb-3 has-bottom-divider" novalidate @submit.prevent="submitForm">
            <div class="nexp-mb-3 has-bottom-divider">
                <div class="nexp-mb-3 time-field">
                    <span>Created:</span>

                    <NuxtTime
                        :datetime="user.createdAt"
                        v-bind="timeFieldProps"
                    />
                </div>

                <div class="nexp-mb-3 time-field">
                    <span>Last updated:</span>

                    <NuxtTime
                        :datetime="user.updatedAt ?? user.createdAt"
                        v-bind="timeFieldProps"
                    />
                </div>
            </div>

            <div class="nexp-mb-3">
                <!--
                    v-model="isEmailEditable"
                    name="canChangeEmail"
                    disabled
                -->

                <!-- <BaseCheckbox
                    :modelValue="isEmailEditable"
                    label="I want to change my email"
                    required
                    class="test-class-1 test-class-2"
                    style="background-color: #eee"
                    @update:model-value="$event => (isEmailEditable = $event)"
                    @update:model-value="isEmailEditable = $event"
                /> -->

                <BaseFieldValidationWrapper :error="errors.canChangeEmail" v-slot="{ describedBy }">
                    <BaseCheckbox
                        v-model="isEmailEditable"
                        label="I want to change my email"
                        name="canChangeEmail"
                        required
                        :aria-invalid="!!errors.canChangeEmail || undefined"
                        :aria-describedby="describedBy"
                        @change="validateField('canChangeEmail', $event)"
                    />
                </BaseFieldValidationWrapper>
            </div>

            <div class="nexp-mb-3">
                <label class="checkbox-field">
                    <input type="checkbox" v-model="isEmailEditable" />
                    <span class="nexp-text-dark">I want to change my email</span>
                </label>
            </div>

            <div class="nexp-mb-3">
                <BaseFieldValidationWrapper :error="errors.email" v-slot="{ describedBy }">
                    <BaseTextField
                        v-model="formData.email"
                        type="email"
                        label="Email:"
                        name="email"
                        autocomplete="email"
                        required
                        :readonly="!isEmailEditable"
                        :invalid="!!errors.email"
                        :aria-describedby="describedBy"
                        @blur="validateField('email', $event, formValidationConfig.email)"
                    />
                </BaseFieldValidationWrapper>
            </div>

            <div class="nexp-mb-3">
                <BaseFieldValidationWrapper :error="errors.username" v-slot="{ describedBy }">
                    <BaseTextField
                        v-model.trim="formData.username"
                        label="Username:"
                        name="username"
                        autocomplete="username"
                        required
                        :invalid="!!errors.username"
                        :aria-describedby="describedBy"
                        @blur="validateField('username', $event, formValidationConfig.username)"
                    />
                </BaseFieldValidationWrapper>
            </div>

            <div class="nexp-mb-3 submit-btn-group">
                <BaseButton label="Save changes" level="primary" :disabled="isUpdating || isUnchanged" />
                <BaseCircleLoader v-if="isUpdating" size="sm" />
            </div>
        </form>

        <BaseButton
            type="button"
            level="reject"
            command="show-modal"
            :commandfor="deleteConfirmationDialogId"
            @click="openDeleteConfirmation"
        >
            Delete account
        </BaseButton>

        <BaseConfirmationDialog
            :ref="deleteConfirmationDialogId"
            :id="deleteConfirmationDialogId"
            :isLoading="isDeleting"
            isConfirmationMode
            title="Are you sure you want to delete your account?"
            @close="closeDeleteConfirmationByAction"
        >
            <BaseToast
                v-if="deleteConfirmationError"
                id="deleteConfirmationError"
                type="error"
                class="nexp-mb-4"
                :message="deleteConfirmationError"
                @close="clearDeleteConfirmationError"
            />

            <div class="nexp-mb-4">
                <p>This action cannot be undone.</p>
                <p>All your data, profile settings and history will be permanently deleted.</p>
            </div>

            <BaseFieldValidationWrapper :error="errors.password" v-slot="{ describedBy }">
                <BaseTextField
                    v-model="password"
                    type="password"
                    label="Password:"
                    autocomplete="off"
                    hint="Enter your password to confirm"
                    required
                    :invalid="!!errors.password"
                    :aria-describedby="describedBy"
                    @input="clearPasswordError"
                />
            </BaseFieldValidationWrapper>
        </BaseConfirmationDialog>
    </main>
</template>

<style scoped lang="scss">
@use '~/assets/scss/page-form';

header {
    display: flex;
    align-items: center;
}

.has-bottom-divider {
    border-bottom: 1px solid #eee;
}

.time-field {
    display: flex;
    flex-direction: column;
    gap: 8px;

    @media (width >= 414px) {
        flex-direction: row;
        justify-content: space-between;
    }
}

.checkbox-field {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    cursor: pointer;

    input {
        margin: 0;
        cursor: inherit;
    }
}

dialog {
    p {
        line-height: 1.2;
        font-size: 12px;

        + p {
            margin-top: 8px;
        }
    }
}
</style>
