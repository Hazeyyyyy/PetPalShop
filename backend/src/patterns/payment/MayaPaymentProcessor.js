const BasePaymentProcessor = require('./BasePaymentProcessor');

class MayaPaymentProcessor extends BasePaymentProcessor {
    constructor() {
        super();

        this.checkoutUrl =
            'https://pg-sandbox.paymaya.com/checkout/v1/checkouts';

        this.paymentStatusUrl =
            'https://pg-sandbox.paymaya.com/payments/v1/payments';
    }

    async createCheckout(amount, referenceNumber, orderId) {
        const response = await fetch(this.checkoutUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization':
                    'Basic ' +
                    Buffer.from(
                        process.env.MAYA_PUBLIC_KEY + ':'
                    ).toString('base64')
            },
            body: JSON.stringify({
                totalAmount: {
                    value: Number(Number(amount).toFixed(2)),
                    currency: 'PHP'
                },
                requestReferenceNumber: referenceNumber,
                redirectUrl: {
                    success: `http://localhost:5173/payment-success?order_id=${encodeURIComponent(orderId)}`,
                    failure: `http://localhost:5173/payment-cancelled?order_id=${encodeURIComponent(orderId)}`,
                    cancel: `http://localhost:5173/payment-cancelled?order_id=${encodeURIComponent(orderId)}`
                }
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error('Maya Checkout request failed.');
        }

        return data;
    }

    async getPaymentStatus(paymentReference) {
        const response = await fetch(
            `${this.paymentStatusUrl}/${encodeURIComponent(paymentReference)}`,
            {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                    'Authorization':
                        'Basic ' +
                        Buffer.from(
                            process.env.MAYA_SECRET_KEY + ':'
                        ).toString('base64')
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                'Unable to retrieve payment status from Maya.'
            );
        }

        return data;
    }
}

module.exports = MayaPaymentProcessor;
