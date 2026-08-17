import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import type { AuthSession, Dashboard, ErrorResponse, HealthStatus, ListPaymentsParams, ListTenantsParams, OtpRequestInput, OtpRequestResponse, OtpVerifyInput, Payment, PaymentInput, QaAccessInput, QaConfig, QaFixture, QaPaymentAlert, QaPaymentAlertInput, QaPaymentConfirmationInput, QaStatus, Tenant, TenantInput, VerifyMagicLinkParams, VerifyWhatsAppWebhookParams, WhatsAppEntryResponse, WhatsAppWebhookPayload } from './api.schemas';
import { customFetch } from '../custom-fetch';
import type { ErrorType, BodyType } from '../custom-fetch';
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
export declare const getHealthCheckUrl: () => string;
/**
 * Returns server health status
 * @summary Health check
 */
export declare const healthCheck: (options?: Parameters<typeof customFetch>[1]) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getRequestOtpUrl: () => string;
/**
 * @summary Send a one-time passcode
 */
export declare const requestOtp: (otpRequestInput: OtpRequestInput, options?: Parameters<typeof customFetch>[1]) => Promise<OtpRequestResponse>;
export declare const getRequestOtpMutationOptions: <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof requestOtp>>, TError, {
        data: BodyType<OtpRequestInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof requestOtp>>, TError, {
    data: BodyType<OtpRequestInput>;
}, TContext>;
export type RequestOtpMutationResult = NonNullable<Awaited<ReturnType<typeof requestOtp>>>;
export type RequestOtpMutationBody = BodyType<OtpRequestInput>;
export type RequestOtpMutationError = ErrorType<void | ErrorResponse>;
/**
* @summary Send a one-time passcode
*/
export declare const useRequestOtp: <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof requestOtp>>, TError, {
        data: BodyType<OtpRequestInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof requestOtp>>, TError, {
    data: BodyType<OtpRequestInput>;
}, TContext>;
export declare const getVerifyOtpUrl: () => string;
/**
 * @summary Verify a one-time passcode and start a session
 */
export declare const verifyOtp: (otpVerifyInput: OtpVerifyInput, options?: Parameters<typeof customFetch>[1]) => Promise<AuthSession>;
export declare const getVerifyOtpMutationOptions: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof verifyOtp>>, TError, {
        data: BodyType<OtpVerifyInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof verifyOtp>>, TError, {
    data: BodyType<OtpVerifyInput>;
}, TContext>;
export type VerifyOtpMutationResult = NonNullable<Awaited<ReturnType<typeof verifyOtp>>>;
export type VerifyOtpMutationBody = BodyType<OtpVerifyInput>;
export type VerifyOtpMutationError = ErrorType<void>;
/**
* @summary Verify a one-time passcode and start a session
*/
export declare const useVerifyOtp: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof verifyOtp>>, TError, {
        data: BodyType<OtpVerifyInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof verifyOtp>>, TError, {
    data: BodyType<OtpVerifyInput>;
}, TContext>;
export declare const getGetWhatsAppEntryUrl: () => string;
/**
 * @summary Get the WhatsApp login deep link and QR code
 */
export declare const getWhatsAppEntry: (options?: Parameters<typeof customFetch>[1]) => Promise<WhatsAppEntryResponse>;
export declare const getGetWhatsAppEntryQueryKey: () => readonly ["/api/auth/whatsapp-entry"];
export declare const getGetWhatsAppEntryQueryOptions: <TData = Awaited<ReturnType<typeof getWhatsAppEntry>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWhatsAppEntry>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getWhatsAppEntry>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetWhatsAppEntryQueryResult = NonNullable<Awaited<ReturnType<typeof getWhatsAppEntry>>>;
export type GetWhatsAppEntryQueryError = ErrorType<unknown>;
/**
 * @summary Get the WhatsApp login deep link and QR code
 */
export declare function useGetWhatsAppEntry<TData = Awaited<ReturnType<typeof getWhatsAppEntry>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWhatsAppEntry>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getVerifyMagicLinkUrl: (params: VerifyMagicLinkParams) => string;
/**
 * @summary Verify a one-time WhatsApp magic link
 */
export declare const verifyMagicLink: (params: VerifyMagicLinkParams, options?: Parameters<typeof customFetch>[1]) => Promise<AuthSession>;
export declare const getVerifyMagicLinkQueryKey: (params?: VerifyMagicLinkParams) => readonly ["/api/auth/magic-link/verify", ...VerifyMagicLinkParams[]];
export declare const getVerifyMagicLinkQueryOptions: <TData = Awaited<ReturnType<typeof verifyMagicLink>>, TError = ErrorType<void>>(params: VerifyMagicLinkParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof verifyMagicLink>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof verifyMagicLink>>, TError, TData> & {
    queryKey: QueryKey;
};
export type VerifyMagicLinkQueryResult = NonNullable<Awaited<ReturnType<typeof verifyMagicLink>>>;
export type VerifyMagicLinkQueryError = ErrorType<void>;
/**
 * @summary Verify a one-time WhatsApp magic link
 */
export declare function useVerifyMagicLink<TData = Awaited<ReturnType<typeof verifyMagicLink>>, TError = ErrorType<void>>(params: VerifyMagicLinkParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof verifyMagicLink>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetSessionUrl: () => string;
/**
 * @summary Get the current session
 */
export declare const getSession: (options?: Parameters<typeof customFetch>[1]) => Promise<AuthSession>;
export declare const getGetSessionQueryKey: () => readonly ["/api/auth/session"];
export declare const getGetSessionQueryOptions: <TData = Awaited<ReturnType<typeof getSession>>, TError = ErrorType<void>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getSession>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getSession>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetSessionQueryResult = NonNullable<Awaited<ReturnType<typeof getSession>>>;
export type GetSessionQueryError = ErrorType<void>;
/**
 * @summary Get the current session
 */
export declare function useGetSession<TData = Awaited<ReturnType<typeof getSession>>, TError = ErrorType<void>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getSession>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getLogoutUrl: () => string;
/**
 * @summary End the current session
 */
export declare const logout: (options?: Parameters<typeof customFetch>[1]) => Promise<void>;
export declare const getLogoutMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof logout>>, TError, void, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof logout>>, TError, void, TContext>;
export type LogoutMutationResult = NonNullable<Awaited<ReturnType<typeof logout>>>;
export type LogoutMutationError = ErrorType<unknown>;
/**
* @summary End the current session
*/
export declare const useLogout: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof logout>>, TError, void, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof logout>>, TError, void, TContext>;
export declare const getVerifyWhatsAppWebhookUrl: (params: VerifyWhatsAppWebhookParams) => string;
/**
 * @summary Verify the Meta WhatsApp webhook subscription
 */
export declare const verifyWhatsAppWebhook: (params: VerifyWhatsAppWebhookParams, options?: Parameters<typeof customFetch>[1]) => Promise<string>;
export declare const getVerifyWhatsAppWebhookQueryKey: (params?: VerifyWhatsAppWebhookParams) => readonly ["/api/webhooks/whatsapp", ...VerifyWhatsAppWebhookParams[]];
export declare const getVerifyWhatsAppWebhookQueryOptions: <TData = Awaited<ReturnType<typeof verifyWhatsAppWebhook>>, TError = ErrorType<void>>(params: VerifyWhatsAppWebhookParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof verifyWhatsAppWebhook>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof verifyWhatsAppWebhook>>, TError, TData> & {
    queryKey: QueryKey;
};
export type VerifyWhatsAppWebhookQueryResult = NonNullable<Awaited<ReturnType<typeof verifyWhatsAppWebhook>>>;
export type VerifyWhatsAppWebhookQueryError = ErrorType<void>;
/**
 * @summary Verify the Meta WhatsApp webhook subscription
 */
export declare function useVerifyWhatsAppWebhook<TData = Awaited<ReturnType<typeof verifyWhatsAppWebhook>>, TError = ErrorType<void>>(params: VerifyWhatsAppWebhookParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof verifyWhatsAppWebhook>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getReceiveWhatsAppWebhookUrl: () => string;
/**
 * Acknowledges immediately and processes the message asynchronously.
 * @summary Acknowledge an incoming WhatsApp message
 */
export declare const receiveWhatsAppWebhook: (whatsAppWebhookPayload: WhatsAppWebhookPayload, options?: Parameters<typeof customFetch>[1]) => Promise<void>;
export declare const getReceiveWhatsAppWebhookMutationOptions: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof receiveWhatsAppWebhook>>, TError, {
        data: BodyType<WhatsAppWebhookPayload>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof receiveWhatsAppWebhook>>, TError, {
    data: BodyType<WhatsAppWebhookPayload>;
}, TContext>;
export type ReceiveWhatsAppWebhookMutationResult = NonNullable<Awaited<ReturnType<typeof receiveWhatsAppWebhook>>>;
export type ReceiveWhatsAppWebhookMutationBody = BodyType<WhatsAppWebhookPayload>;
export type ReceiveWhatsAppWebhookMutationError = ErrorType<void>;
/**
* @summary Acknowledge an incoming WhatsApp message
*/
export declare const useReceiveWhatsAppWebhook: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof receiveWhatsAppWebhook>>, TError, {
        data: BodyType<WhatsAppWebhookPayload>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof receiveWhatsAppWebhook>>, TError, {
    data: BodyType<WhatsAppWebhookPayload>;
}, TContext>;
export declare const getGetDashboardUrl: () => string;
/**
 * @summary Get dashboard overview
 */
export declare const getDashboard: (options?: Parameters<typeof customFetch>[1]) => Promise<Dashboard>;
export declare const getGetDashboardQueryKey: () => readonly ["/api/dashboard"];
export declare const getGetDashboardQueryOptions: <TData = Awaited<ReturnType<typeof getDashboard>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getDashboard>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getDashboard>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetDashboardQueryResult = NonNullable<Awaited<ReturnType<typeof getDashboard>>>;
export type GetDashboardQueryError = ErrorType<unknown>;
/**
 * @summary Get dashboard overview
 */
export declare function useGetDashboard<TData = Awaited<ReturnType<typeof getDashboard>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getDashboard>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListTenantsUrl: (params?: ListTenantsParams) => string;
/**
 * @summary List tenants
 */
export declare const listTenants: (params?: ListTenantsParams, options?: Parameters<typeof customFetch>[1]) => Promise<Tenant[]>;
export declare const getListTenantsQueryKey: (params?: ListTenantsParams) => readonly ["/api/tenants", ...ListTenantsParams[]];
export declare const getListTenantsQueryOptions: <TData = Awaited<ReturnType<typeof listTenants>>, TError = ErrorType<unknown>>(params?: ListTenantsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listTenants>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listTenants>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListTenantsQueryResult = NonNullable<Awaited<ReturnType<typeof listTenants>>>;
export type ListTenantsQueryError = ErrorType<unknown>;
/**
 * @summary List tenants
 */
export declare function useListTenants<TData = Awaited<ReturnType<typeof listTenants>>, TError = ErrorType<unknown>>(params?: ListTenantsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listTenants>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateTenantUrl: () => string;
/**
 * @summary Add a tenant
 */
export declare const createTenant: (tenantInput: TenantInput, options?: Parameters<typeof customFetch>[1]) => Promise<Tenant>;
export declare const getCreateTenantMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createTenant>>, TError, {
        data: BodyType<TenantInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createTenant>>, TError, {
    data: BodyType<TenantInput>;
}, TContext>;
export type CreateTenantMutationResult = NonNullable<Awaited<ReturnType<typeof createTenant>>>;
export type CreateTenantMutationBody = BodyType<TenantInput>;
export type CreateTenantMutationError = ErrorType<unknown>;
/**
* @summary Add a tenant
*/
export declare const useCreateTenant: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createTenant>>, TError, {
        data: BodyType<TenantInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createTenant>>, TError, {
    data: BodyType<TenantInput>;
}, TContext>;
export declare const getListPaymentsUrl: (params?: ListPaymentsParams) => string;
/**
 * @summary List rent payments
 */
export declare const listPayments: (params?: ListPaymentsParams, options?: Parameters<typeof customFetch>[1]) => Promise<Payment[]>;
export declare const getListPaymentsQueryKey: (params?: ListPaymentsParams) => readonly ["/api/payments", ...ListPaymentsParams[]];
export declare const getListPaymentsQueryOptions: <TData = Awaited<ReturnType<typeof listPayments>>, TError = ErrorType<unknown>>(params?: ListPaymentsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPayments>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listPayments>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListPaymentsQueryResult = NonNullable<Awaited<ReturnType<typeof listPayments>>>;
export type ListPaymentsQueryError = ErrorType<unknown>;
/**
 * @summary List rent payments
 */
export declare function useListPayments<TData = Awaited<ReturnType<typeof listPayments>>, TError = ErrorType<unknown>>(params?: ListPaymentsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPayments>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreatePaymentUrl: () => string;
/**
 * @summary Record a forwarded payment alert
 */
export declare const createPayment: (paymentInput: PaymentInput, options?: Parameters<typeof customFetch>[1]) => Promise<Payment>;
export declare const getCreatePaymentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createPayment>>, TError, {
        data: BodyType<PaymentInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createPayment>>, TError, {
    data: BodyType<PaymentInput>;
}, TContext>;
export type CreatePaymentMutationResult = NonNullable<Awaited<ReturnType<typeof createPayment>>>;
export type CreatePaymentMutationBody = BodyType<PaymentInput>;
export type CreatePaymentMutationError = ErrorType<unknown>;
/**
* @summary Record a forwarded payment alert
*/
export declare const useCreatePayment: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createPayment>>, TError, {
        data: BodyType<PaymentInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createPayment>>, TError, {
    data: BodyType<PaymentInput>;
}, TContext>;
export declare const getVerifyPaymentUrl: (id: number) => string;
/**
 * @summary Verify a pending payment
 */
export declare const verifyPayment: (id: number, options?: Parameters<typeof customFetch>[1]) => Promise<Payment>;
export declare const getVerifyPaymentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof verifyPayment>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof verifyPayment>>, TError, {
    id: number;
}, TContext>;
export type VerifyPaymentMutationResult = NonNullable<Awaited<ReturnType<typeof verifyPayment>>>;
export type VerifyPaymentMutationError = ErrorType<unknown>;
/**
* @summary Verify a pending payment
*/
export declare const useVerifyPayment: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof verifyPayment>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof verifyPayment>>, TError, {
    id: number;
}, TContext>;
export declare const getGetQaStatusUrl: () => string;
/**
 * @summary Check whether preview QA mode is enabled
 */
export declare const getQaStatus: (options?: Parameters<typeof customFetch>[1]) => Promise<QaStatus>;
export declare const getGetQaStatusQueryKey: () => readonly ["/api/qa/status"];
export declare const getGetQaStatusQueryOptions: <TData = Awaited<ReturnType<typeof getQaStatus>>, TError = ErrorType<void>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getQaStatus>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getQaStatus>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetQaStatusQueryResult = NonNullable<Awaited<ReturnType<typeof getQaStatus>>>;
export type GetQaStatusQueryError = ErrorType<void>;
/**
 * @summary Check whether preview QA mode is enabled
 */
export declare function useGetQaStatus<TData = Awaited<ReturnType<typeof getQaStatus>>, TError = ErrorType<void>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getQaStatus>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetQaConfigUrl: () => string;
/**
 * @summary Check whether QA access is available
 */
export declare const getQaConfig: (options?: Parameters<typeof customFetch>[1]) => Promise<QaConfig>;
export declare const getGetQaConfigQueryKey: () => readonly ["/api/qa/config"];
export declare const getGetQaConfigQueryOptions: <TData = Awaited<ReturnType<typeof getQaConfig>>, TError = ErrorType<void>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getQaConfig>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getQaConfig>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetQaConfigQueryResult = NonNullable<Awaited<ReturnType<typeof getQaConfig>>>;
export type GetQaConfigQueryError = ErrorType<void>;
/**
 * @summary Check whether QA access is available
 */
export declare function useGetQaConfig<TData = Awaited<ReturnType<typeof getQaConfig>>, TError = ErrorType<void>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getQaConfig>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getRequestQaAccessUrl: () => string;
/**
 * @summary Enter the QA account with the published credential when required
 */
export declare const requestQaAccess: (qaAccessInput?: QaAccessInput, options?: Parameters<typeof customFetch>[1]) => Promise<AuthSession>;
export declare const getRequestQaAccessMutationOptions: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof requestQaAccess>>, TError, {
        data?: BodyType<QaAccessInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof requestQaAccess>>, TError, {
    data?: BodyType<QaAccessInput>;
}, TContext>;
export type RequestQaAccessMutationResult = NonNullable<Awaited<ReturnType<typeof requestQaAccess>>>;
export type RequestQaAccessMutationBody = BodyType<QaAccessInput> | undefined;
export type RequestQaAccessMutationError = ErrorType<void>;
/**
* @summary Enter the QA account with the published credential when required
*/
export declare const useRequestQaAccess: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof requestQaAccess>>, TError, {
        data?: BodyType<QaAccessInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof requestQaAccess>>, TError, {
    data?: BodyType<QaAccessInput>;
}, TContext>;
export declare const getGetQaFixtureUrl: () => string;
/**
 * @summary Get deterministic preview QA fixture state
 */
export declare const getQaFixture: (options?: Parameters<typeof customFetch>[1]) => Promise<QaFixture>;
export declare const getGetQaFixtureQueryKey: () => readonly ["/api/qa/fixture"];
export declare const getGetQaFixtureQueryOptions: <TData = Awaited<ReturnType<typeof getQaFixture>>, TError = ErrorType<void>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getQaFixture>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getQaFixture>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetQaFixtureQueryResult = NonNullable<Awaited<ReturnType<typeof getQaFixture>>>;
export type GetQaFixtureQueryError = ErrorType<void>;
/**
 * @summary Get deterministic preview QA fixture state
 */
export declare function useGetQaFixture<TData = Awaited<ReturnType<typeof getQaFixture>>, TError = ErrorType<void>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getQaFixture>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getSimulateQaPaymentUrl: () => string;
/**
 * @summary Parse a simulated forwarded WhatsApp payment alert
 */
export declare const simulateQaPayment: (qaPaymentAlertInput: QaPaymentAlertInput, options?: Parameters<typeof customFetch>[1]) => Promise<QaPaymentAlert>;
export declare const getSimulateQaPaymentMutationOptions: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof simulateQaPayment>>, TError, {
        data: BodyType<QaPaymentAlertInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof simulateQaPayment>>, TError, {
    data: BodyType<QaPaymentAlertInput>;
}, TContext>;
export type SimulateQaPaymentMutationResult = NonNullable<Awaited<ReturnType<typeof simulateQaPayment>>>;
export type SimulateQaPaymentMutationBody = BodyType<QaPaymentAlertInput>;
export type SimulateQaPaymentMutationError = ErrorType<void>;
/**
* @summary Parse a simulated forwarded WhatsApp payment alert
*/
export declare const useSimulateQaPayment: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof simulateQaPayment>>, TError, {
        data: BodyType<QaPaymentAlertInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof simulateQaPayment>>, TError, {
    data: BodyType<QaPaymentAlertInput>;
}, TContext>;
export declare const getConfirmQaPaymentUrl: () => string;
/**
 * @summary Confirm a parsed QA payment alert
 */
export declare const confirmQaPayment: (qaPaymentConfirmationInput: QaPaymentConfirmationInput, options?: Parameters<typeof customFetch>[1]) => Promise<Payment>;
export declare const getConfirmQaPaymentMutationOptions: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof confirmQaPayment>>, TError, {
        data: BodyType<QaPaymentConfirmationInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof confirmQaPayment>>, TError, {
    data: BodyType<QaPaymentConfirmationInput>;
}, TContext>;
export type ConfirmQaPaymentMutationResult = NonNullable<Awaited<ReturnType<typeof confirmQaPayment>>>;
export type ConfirmQaPaymentMutationBody = BodyType<QaPaymentConfirmationInput>;
export type ConfirmQaPaymentMutationError = ErrorType<void>;
/**
* @summary Confirm a parsed QA payment alert
*/
export declare const useConfirmQaPayment: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof confirmQaPayment>>, TError, {
        data: BodyType<QaPaymentConfirmationInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof confirmQaPayment>>, TError, {
    data: BodyType<QaPaymentConfirmationInput>;
}, TContext>;
export {};
//# sourceMappingURL=api.d.ts.map