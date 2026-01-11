export const USERS = {
    VALID: {
        username: 'standard_user',
        password: 'secret_sauce'
    },
    INVALID: {
        username: 'invalid_user',
        password: 'randomPass'
    }

} as const;



export const ERROR_MESSAGES =  {
    INVALID_CREDS : 'Epic sadface: Username and password do not match any user in this service'
} as const;

