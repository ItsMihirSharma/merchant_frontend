import type { PaymentWindowData, PaymentResult } from '../types';

// Backend URL for fetching merchant config
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';

/**
 * Fetch merchant configuration from backend
 * Returns merchant address and checkout widget URL dynamically
 */
async function fetchMerchantConfig(): Promise<{
    merchantAddress: string;
    merchantName: string;
    checkoutWidgetUrl: string;
}> {
    try {
        const response = await fetch(`${BACKEND_URL}/api/config`);

        if (!response.ok) {
            throw new Error(`Backend returned ${response.status}`);
        }

        const data = await response.json();

        if (!data.success || !data.config.merchantAddress) {
            throw new Error('Invalid merchant configuration from backend');
        }

        return {
            merchantAddress: data.config.merchantAddress,
            merchantName: data.config.merchantName || 'Merchant',
            checkoutWidgetUrl: data.config.checkoutWidgetUrl || 'http://localhost:5176'
        };
    } catch (error) {
        console.error('Failed to fetch merchant config:', error);
        throw new Error('Unable to connect to merchant backend. Please try again later.');
    }
}

export async function openPaymentWindow(orderData: PaymentWindowData): Promise<PaymentResult> {
    // Fetch merchant address and checkout URL from backend API
    const merchantConfig = await fetchMerchantConfig();

    const params = new URLSearchParams({
        orderId: orderData.orderId,
        amount: orderData.amount.toString(),
        currency: orderData.currency,
        merchantId: merchantConfig.merchantAddress, // Dynamic from backend
        returnUrl: orderData.returnUrl,
        items: JSON.stringify(orderData.items)
    });

    // Use checkout widget URL from backend (Vercel deployment)
    const checkoutUrl = `${merchantConfig.checkoutWidgetUrl}?${params}`;

    console.log('Opening checkout with merchant:', merchantConfig.merchantAddress);
    console.log('Checkout widget URL:', merchantConfig.checkoutWidgetUrl);

    const popup = window.open(
        checkoutUrl,
        'web3pay-checkout',
        'width=500,height=700,toolbar=no,menubar=no,scrollbars=yes,resizable=yes'
    );

    return new Promise((resolve, reject) => {
        // Check if popup was blocked
        if (!popup || popup.closed || typeof popup.closed === 'undefined') {
            reject(new Error('Popup blocked. Please allow popups for this site.'));
            return;
        }

        const messageHandler = (event: MessageEvent<PaymentResult>) => {
            // Verify origin for security (in production, verify against your IPFS gateway)
            // For now, we accept any origin for testing

            if (event.data && event.data.type) {
                window.removeEventListener('message', messageHandler);

                if (event.data.type === 'PAYMENT_SUCCESS') {
                    resolve(event.data);
                } else if (event.data.type === 'PAYMENT_ERROR') {
                    reject(event.data);
                } else if (event.data.type === 'PAYMENT_CANCELLED') {
                    reject(new Error('Payment cancelled by user'));
                }
            }
        };

        window.addEventListener('message', messageHandler);

        // Check if popup is closed manually
        const checkClosed = setInterval(() => {
            if (popup.closed) {
                clearInterval(checkClosed);
                window.removeEventListener('message', messageHandler);
                reject(new Error('Payment window closed'));
            }
        }, 1000);
    });
}

export function simulatePaymentSuccess(orderId: string): void {
    // For testing: simulate a successful payment message
    const mockResult: PaymentResult = {
        type: 'PAYMENT_SUCCESS',
        orderId,
        txHash: '0x' + Math.random().toString(16).substring(2, 66),
        paymentId: '0x' + Math.random().toString(16).substring(2, 66)
    };

    window.postMessage(mockResult, '*');
}
