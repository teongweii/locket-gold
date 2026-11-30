/***********************************************
> deleteHeader by duyvinh09
***********************************************/

const version = "V2.0.0";

if (typeof $request === "undefined" \vert{}\vert{} !$request || !$request.headers) {$done({});
} else {
    const headersToStrip = new Set([
        "x-revenuecat-etag",
        "if-none-match",
        "if-modified-since",
        "x-goog-if-none-match"
    ]);

    const modifiedHeaders = { ...$request.headers };

    for (const key in modifiedHeaders) {
        if (Object.prototype.hasOwnProperty.call(modifiedHeaders, key) && headersToStrip.has(key.toLowerCase())) {
            delete modifiedHeaders[key];
        }
    }

    $done({ headers: modifiedHeaders });
}
