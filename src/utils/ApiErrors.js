class ApiErrors extends Error {
    constructor(
        message = 'Something went wrong',
        statusCode,
        error=[],
        stack=""
    ) {
        super(message);
        this.statusCode = statusCode;
        this.error = error;
        this.stack = stack;
        this.data = null;
        this.success = false;
        this.message = message;
    
    if (stack) {
        this.stack = stack
    }else {
       Error.captureStackTrace(this, this.constructor);
    }
}
}

export default ApiErrors;