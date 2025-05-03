export function findLast<T>(
    array: Array<T>,
    predicate: (value: T) => boolean,
): T | undefined {
    const length = array.length;
    for (let i = length - 1; i >= 0; i -= 1) {
        if (predicate(array[i])) {
            return array[i];
        }
    }
}

export function patch(
    source: { [key: string]: any },
    name: string,
    replacement: (...args: unknown[]) => unknown,
): () => void {
    try {
        if (!(name in source)) {
            return () => {
                //
            };
        }

        const original = source[name] as () => unknown;
        const wrapped = replacement(original);

        // Make sure it's a function first, as we need to attach an empty prototype for `defineProperties` to work
        // otherwise it'll throw "TypeError: Object.defineProperties called on non-object"
        if (typeof wrapped === 'function') {
            // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
            wrapped.prototype = wrapped.prototype || {};
            Object.defineProperties(wrapped, {
                __browser_original__: {
                    enumerable: false,
                    value: original,
                },
            });
        }

        source[name] = wrapped;

        return () => {
            source[name] = original;
        };
    } catch {
        return () => {
            //
        };
        // This can throw if multiple fill happens on a global object like XMLHttpRequest
        // Fixes https://github.com/getsentry/sentry-javascript/issues/2043
    }
}

export async function fetchData(postId: string) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
    } catch (error) {
        console.error("Could not fetch data: ", error);
    }
}


export async function updateData(postId: string, newData: any) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newData),
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const updatedData = await response.json();
    } catch (error) {
        console.error("Could not update data: ", error);
    }
}

export const generateUUID = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        const r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

export const getBasicInfo = async (apiKey: string) => {
    const response = await fetch(`https://apnkygcumpziumygkpuf.supabase.co/functions/v1/hello`, {
        headers: {
            'apikey': apiKey
        }
    });
    const data = await response.json();
    return data;
}


export const getClientDetails = async (apiKey: string) => {
    // Retrieve window size
    const windowSize = {
        width: window.innerWidth,
        height: window.innerHeight
    };

    // Retrieve OS and browser from the userAgent string
    const userAgent = navigator.userAgent;
    let os = "Unknown OS";
    let browser = "Unknown Browser";

    // Detect OS
    if (userAgent.includes("Win")) os = "Windows";
    else if (userAgent.includes("Mac")) os = "MacOS";
    else if (userAgent.includes("X11")) os = "UNIX";
    else if (userAgent.includes("Linux")) os = "Linux";
    else if (userAgent.includes("Android")) os = "Android";
    else if (userAgent.includes("like Mac")) os = "iOS";

    // Detect Browser
    if (userAgent.includes("Firefox")) browser = "Firefox";
    else if (userAgent.includes("SamsungBrowser")) browser = "Samsung Internet";
    else if (userAgent.includes("Opera") || userAgent.includes("OPR")) browser = "Opera";
    else if (userAgent.includes("Chromium")) browser = "Chromium";
    else if (userAgent.includes("Chrome")) browser = "Chrome";
    else if (userAgent.includes("Safari") && !userAgent.includes("Chrome") && !userAgent.includes("Chromium")) browser = "Safari";
    else if (userAgent.includes("Edge")) browser = "Edge";
    else if (userAgent.includes("MSIE") || userAgent.includes("Trident/")) browser = "Internet Explorer";

    const basicInfo = await getBasicInfo(apiKey);

    return {
        windowSize: `${windowSize.width} x ${windowSize.height}`,
        os,
        browser,
        country: basicInfo.country,
        basicInfo
    };
}

const sensitiveInfoRegexes = [
    // JWT token (a typical JWT has three base64url encoded parts separated by dots)
    /eyJ[a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]+/, // Matches JWT tokens

    // AWS access key ID (example pattern, typically 20 alphanumeric characters starting with 'AKIA')
    /\bAKIA[0-9A-Z]{16}\b/, // Matches AWS access key ID

    // AWS secret access key (example pattern, typically 40 alphanumeric characters)
    /\b[A-Za-z0-9\/+]{40}\b/, // Matches AWS secret access key

    // Azure subscription keys (example pattern, typically 32 hexadecimal characters)
    /\b[a-f0-9]{32}\b/i, // Matches Azure subscription keys

    // Google API keys (example pattern, typically 39 alphanumeric characters starting with 'AIza')
    /\bAIza[0-9A-Za-z-_]{35}\b/, // Matches Google API keys

    // MongoDB connection strings
    /mongodb(?:\+srv)?:\/\/[^ \n\r]+/, // Matches MongoDB connection strings

    // RSA private key (typical header and footer for PEM format)
    /-----BEGIN RSA PRIVATE KEY-----(?:[\s\S]+?)-----END RSA PRIVATE KEY-----/, // Matches RSA private keys

    // SSH private key (typical header and footer for PEM format)
    /-----BEGIN (?:DSA|RSA|EC|OPENSSH) PRIVATE KEY-----(?:[\s\S]+?)-----END (?:DSA|RSA|EC|OPENSSH) PRIVATE KEY-----/, // Matches SSH private keys

    // PEM encoded certificate
    /-----BEGIN CERTIFICATE-----(?:[\s\S]+?)-----END CERTIFICATE-----/, // Matches PEM encoded certificates

    // Slack API tokens (starting with 'xoxp-', 'xoxb-', or 'xoxa-')
    /\bxox[pbar]\-[0-9]{12}\-[0-9]{12}\-[a-zA-Z0-9]{24}\b/, // Matches Slack API tokens

    // GitHub personal access tokens (typically 40 alphanumeric characters)
    /\bghp_[A-Za-z0-9]{36}\b/, // Matches GitHub personal access tokens

    // Facebook access tokens
    /\bEAACEdEose0cBA[0-9A-Za-z]+/, // Matches Facebook access tokens

    // PayPal access tokens (example pattern, 'access_token$production$<32-char identifier>')
    /\baccess_token\$production\$[0-9a-zA-Z\-_]{32}\b/, // Matches PayPal access tokens
];

export const replaceSecrets = (obj, regexes = sensitiveInfoRegexes) => {

    // Helper function to check if a value matches any regex in the array
    function matchesAnyRegex(value, regexes) {
        return regexes.some(regex => regex.test(value));
    }

    // Helper function to check if a value is a URL
    function isURL(value) {
        try {
            new URL(value);
            return true;
        } catch (_) {
            return false;
        }
    }

    // Helper function to check if a string is valid JSON
    function isJSONString(value) {
        try {
            JSON.parse(value);
            return true;
        } catch (e) {
            return false;
        }
    }

    // Recursive function to traverse and replace matching values
    function traverseAndReplace(obj, regexes) {
        if (Array.isArray(obj)) {
            // Traverse each item in the array
            return obj.map(item => traverseAndReplace(item, regexes));
        } else if (typeof obj === 'object' && obj !== null) {
            // Create a new object to avoid modifying the original object
            const newObj = {};
            for (let key in obj) {
                if (obj.hasOwnProperty(key)) {
                    newObj[key] = traverseAndReplace(obj[key], regexes);
                }
            }
            return newObj;
        } else if (typeof obj === 'string') {
            if (isURL(obj)) {
                // Return the URL as is
                return obj;
            } else if (isJSONString(obj)) {
                // Parse JSON string, replace secrets, and convert back to string
                const parsedJSON = JSON.parse(obj);
                const replacedJSON = traverseAndReplace(parsedJSON, regexes);
                return JSON.stringify(replacedJSON);
            } else if (matchesAnyRegex(obj, regexes)) {
                // Replace matching string values
                return "SECRET_NOT_STORED";
            }
        }
        return obj;
    }

    return traverseAndReplace(obj, regexes);
};;


