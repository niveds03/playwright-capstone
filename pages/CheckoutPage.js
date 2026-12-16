export class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.overlay = page.getByTestId('shop-checkout-overlay');
    this.closeBtn = page.getByTestId('shop-checkout-close');

    //Address
    this.stepAddress = page.getByTestId('shop-step-address');
    this.fullName = page.getByTestId('shop-fullname');
    this.address = page.getByTestId('shop-address');
    this.city = page.getByTestId('shop-city');
    this.pincode = page.getByTestId('shop-pincode');
    this.phone = page.getByTestId('shop-phone');
    this.toPaymentBtn = page.getByTestId('shop-to-payment');

    //Payment
    this.stepPayment = page.getByTestId('shop-step-payment');
    this.payOptionCard = page.getByTestId('pay-option-card');
    this.payOptionUpi = page.getByTestId('pay-option-upi');
    this.payOptionCod = page.getByTestId('pay-option-cod');
    this.cardFields = page.getByTestId('shop-card-fields');
    this.cardNumber = page.getByTestId('shop-card-number');
    this.cardExpiry = page.getByTestId('shop-card-expiry');
    this.cardCvv = page.getByTestId('shop-card-cvv');
    this.upiField = page.getByTestId('shop-upi-field');
    this.upiId = page.getByTestId('shop-upi-id');
    this.backToAddressBtn = page.getByTestId('shop-back-address');
    this.placeOrderBtn = page.getByTestId('shop-place-order');
    this.stepConfirmation = page.getByTestId('shop-step-confirmation');
    this.orderId = page.getByTestId('shop-order-id');
    this.continueShoppingBtn = page.getByTestId('shop-continue-shopping');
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
