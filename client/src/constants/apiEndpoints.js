export const API = {
    ACCOUNTS : {
        AUTHENTICATE_USER: "/user/authenticate-user/",
        LOGOUT: "/user/logout/",
        ME: "/user/me/"
    },
    PROFILE: {
        CREATE: "/profile/create-new-profile",
        MINE: "/profile/my-profile",
        UPDATE: "/profile/update-profile",
        DELETE: "/profile/delete-profile",
    },
    UNI: {
        ALL: "/uni-details/usa-uni/",
        ONE: (index) => `/uni-details/usa-uni/${index}`,
        MATCHES: "/uni-details/matches",
    },
    PAYMENTS: {
        SUBMIT: "/payments/submit",
        STATUS: "/payments/my-status",
        MINE: "/payments/mine",
        CANCEL: "/payments/cancel",
    },
    REVIEWS: {
        CREATE: "/reviews",
        MINE: "/reviews/mine",
    },
    SAVED: {
        NOTES: "/saved/notes",
        UNIVERSITIES: "/saved/universities",
    },
    NOTIFICATIONS: {
        MINE: "/notifications/mine",
        UNREAD_COUNT: "/notifications/unread-count",
        MARK_READ: (id) => `/notifications/${id}/read`,
    },
}
