export class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.overlay = page.locator('#shopCheckoutOverlay');
    this.closeBtn = page.locator('#shopCheckoutClose');

    // Address
    this.stepAddress = page.locator('#shopStepAddress');
    this.fullName = page.locator('#shopFullName');
    this.address = page.locator('#shopAddress');
    this.city = page.locator('#shopCity');
    this.pincode = page.locator('#shopPincode');
    this.phone = page.locator('#shopPhone');
    this.toPaymentBtn = page.locator('#shopToPayment');

    // Payment
    this.stepPayment = page.locator('#shopStepPayment');
    this.payOptionCard = page.locator('[data-testid="pay-option-card"]');
    this.payOptionUpi = page.locator('[data-testid="pay-option-upi"]');
    this.payOptionCod = page.locator('[data-testid="pay-option-cod"]');
    this.cardFields = page.locator('#shopCardFields');
    this.cardNumber = page.locator('#shopCardNumber');
    this.cardExpiry = page.locator('#shopCardExpiry');
    this.cardCvv = page.locator('#shopCardCvv');
    this.upiField = page.locator('#shopUpiField');
    this.upiId = page.locator('#shopUpiId');
    this.backToAddressBtn = page.locator('#shopBackToAddress');
    this.placeOrderBtn = page.locator('#shopPlaceOrder');

    // Confirmation
    this.stepConfirmation = page.locator('#shopStepConfirmation');
    this.orderId = page.locator('#shopStepConfirmation .shop-order-id');
    this.continueShoppingBtn = page.locator('#shopContinueShopping');
  }

  async fillShippingAddress(data) {
    await this.fullName.fill(data.fullName);
    await this.address.fill(data.address);
    await this.city.fill(data.city);
    await this.pincode.fill(data.pincode);
    await this.phone.fill(data.phone);
  }

  async continueToPayment() {
    await this.toPaymentBtn.click();
  }

  async fillCardDetails(payment) {
    await this.cardNumber.fill(payment.cardNumber);
    await this.cardExpiry.fill(payment.expiry);
    await this.cardCvv.fill(payment.cvv);
  }
}
