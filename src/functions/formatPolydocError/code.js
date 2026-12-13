function formatPolydocError(body, fallback) {
    // A 400 from the API's request validation names each failing field in
    // details: [{ path, message }]. Append them so the scenario log shows which
    // field to fix, not only "Request validation failed".
    var isObject = typeof body === 'object' && body !== null && !Array.isArray(body);
    var message = isObject && typeof body.message === 'string' ? body.message : '';
    var parts = [];
    var details = isObject && Array.isArray(body.details) ? body.details : [];
    for (var i = 0; i < details.length; i++) {
        var d = details[i];
        if (!d || typeof d.message !== 'string') continue;
        parts.push(d.path ? d.path + ': ' + d.message : d.message);
    }
    var fields = parts.join('; ');
    if (!fields) return message || fallback;
    return message ? message + ' (' + fields + ')' : fields;
}
