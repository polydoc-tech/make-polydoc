it('appends the validation details to the message', () => {
    assert.equal(
        formatPolydocError(
            {
                message: 'Request validation failed.',
                details: [{ path: 'eInvoice.invoice.issueDate', message: "must have required property 'issueDate'" }],
            },
            'fallback'
        ),
        "Request validation failed. (eInvoice.invoice.issueDate: must have required property 'issueDate')"
    );
});

it('falls back when the body has no message', () => {
    assert.equal(formatPolydocError({}, 'fallback'), 'fallback');
});
