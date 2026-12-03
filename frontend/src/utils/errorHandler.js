export const getErrorMessage = (error) => {
    if (error.response && error.response.data) {
        return error.response.data.message || 'Something went wrong.';
    }

    if (!navigator.onLine) {
        return 'You are offline. Please check your internet connection.';
    }

    return 'Unable to connect to the server. Please try again.';
};