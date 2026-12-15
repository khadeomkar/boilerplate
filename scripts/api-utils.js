/**
 * Common API utility functions for making fetch requests
 */

/**
 * Makes a fetch request to the specified URL
 * @param {string} url - The URL to fetch data from
 * @param {object} options - Optional fetch options (method, headers, body, etc.)
 * @returns {Promise<any>} - Returns the parsed JSON response
 * @throws {Error} - Throws error if request fails
 */
export async function fetchAPI(url, options = {}) {
    try {
        const response = await fetch(url, options);

        if (!response.ok) {
            throw new Error(`API request failed: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error('API request error:', error);
        throw error;
    }
}

/**
 * Makes a GET request to the specified URL
 * @param {string} url - The URL to fetch data from
 * @param {object} headers - Optional custom headers
 * @returns {Promise<any>} - Returns the parsed JSON response
 */
export async function fetchGet(url, headers = {}) {
    return fetchAPI(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            ...headers,
        },
    });
}

/**
 * Makes a POST request to the specified URL
 * @param {string} url - The URL to send data to
 * @param {object} body - The data to send in the request body
 * @param {object} headers - Optional custom headers
 * @returns {Promise<any>} - Returns the parsed JSON response
 */
export async function fetchPost(url, body = {}, headers = {}) {
    return fetchAPI(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            ...headers,
        },
        body: JSON.stringify(body),
    });
}

/**
 * Makes a PUT request to the specified URL
 * @param {string} url - The URL to send data to
 * @param {object} body - The data to send in the request body
 * @param {object} headers - Optional custom headers
 * @returns {Promise<any>} - Returns the parsed JSON response
 */
export async function fetchPut(url, body = {}, headers = {}) {
    return fetchAPI(url, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            ...headers,
        },
        body: JSON.stringify(body),
    });
}

/**
 * Makes a DELETE request to the specified URL
 * @param {string} url - The URL to send the delete request to
 * @param {object} headers - Optional custom headers
 * @returns {Promise<any>} - Returns the parsed JSON response
 */
export async function fetchDelete(url, headers = {}) {
    return fetchAPI(url, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            ...headers,
        },
    });
}
