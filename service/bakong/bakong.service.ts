import { PaymentRequest, QRCodeResponse, TransactionStatus, BakongConfig } from '@/types/bakong-types';

class BakongService {
  private config: BakongConfig;

  constructor() {
    this.config = {
      apiToken: process.env.BAKONG_API_TOKEN || '',
      baseUrl: process.env.BAKONG_BASE_URL || 'https://api.bakong.nbc.org.kh',
      appName: process.env.BAKONG_APP_NAME || 'SelaMonty',
      appIcon: process.env.BAKONG_APP_ICON || '/logo.png',
      appDeeplink: process.env.BAKONG_APP_DEEPLINK || 'selamonty://payment'
    };
  }

  /**
   * Generate QR code for payment
   */
  async generateQRCode(paymentRequest: PaymentRequest): Promise<QRCodeResponse> {
    try {
      const response = await fetch(`${this.config.baseUrl}/qr/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.config.apiToken}`,
        },
        body: JSON.stringify({
          amount: paymentRequest.amount,
          currency: paymentRequest.currency,
          description: paymentRequest.description,
          customerPhone: paymentRequest.customerPhone,
          orderId: paymentRequest.orderId,
          merchantId: paymentRequest.merchantId,
          appName: this.config.appName,
          appIcon: this.config.appIcon,
          appDeeplink: this.config.appDeeplink
        }),
      });

      if (!response.ok) {
        throw new Error(`Bakong API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error generating Bakong QR code:', error);
      throw new Error('Failed to generate payment QR code');
    }
  }

  /**
   * Check transaction status
   */
  async checkTransactionStatus(orderId: string): Promise<TransactionStatus> {
    try {
      const response = await fetch(`${this.config.baseUrl}/transaction/status/${orderId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.config.apiToken}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Bakong API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error checking Bakong transaction status:', error);
      throw new Error('Failed to check transaction status');
    }
  }

  /**
   * Create a unique order ID
   */
  generateOrderId(): string {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 15);
    return `SM_${timestamp}_${random}`.toUpperCase();
  }

  /**
   * Validate payment request
   */
  validatePaymentRequest(request: PaymentRequest): boolean {
    return !!(
      request.amount &&
      request.amount > 0 &&
      request.currency &&
      request.description &&
      request.orderId &&
      request.merchantId
    );
  }
}

export const bakongService = new BakongService(); 