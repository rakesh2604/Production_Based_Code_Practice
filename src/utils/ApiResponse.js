class ApiResponse {
    constructor({ statusCode = 200, message = 'Success', data = null }) {
        this.statusCode = statusCode;
        this.message = message;
        this.data = data;
        this.success = statusCode >= 200 && statusCode < 300;    
    }
}

export default ApiResponse;