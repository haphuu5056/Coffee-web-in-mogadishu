import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { CreditCard, CheckCircle } from "lucide-react";

export default function PaymentForm({
  formData,
  handleInputChange,
  setFormData,
  isProcessing,
  totalPrice,
}) {
  return (
    <div className="mt-6 md:mt-8">
      <h2 className="text-lg md:text-xl font-semibold text-[#2C1810] mb-4 flex items-center">
        <CreditCard className="mr-2 h-5 w-5 text-[#8B4513]" />
        Payment Method
      </h2>
      <RadioGroup
        name="paymentMethod"
        value={formData.paymentMethod}
        onValueChange={(value) =>
          setFormData((prevData) => ({
            ...prevData,
            paymentMethod: value,
          }))
        }
      >
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="credit-card" id="credit-card" />
          <Label htmlFor="credit-card">Credit Card</Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="paypal" id="paypal" />
          <Label htmlFor="paypal">PayPal</Label>
        </div>
      </RadioGroup>

      {formData.paymentMethod === "credit-card" && (
        <div className="mt-4 space-y-4">
          <div>
            <Label htmlFor="cardNumber">Card Number</Label>
            <Input
              id="cardNumber"
              name="cardNumber"
              value={formData.cardNumber}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="expiryDate">Expiry Date</Label>
              <Input
                id="expiryDate"
                name="expiryDate"
                placeholder="MM/YY"
                value={formData.expiryDate}
                onChange={handleInputChange}
                required
              />
            </div>
            <div>
              <Label htmlFor="cvv">CVV</Label>
              <Input
                id="cvv"
                name="cvv"
                value={formData.cvv}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>
        </div>
      )}

      <Button
        type="submit"
        className="w-full mt-6 bg-[#8B4513] hover:bg-[#2C1810] text-white"
        disabled={isProcessing}
      >
        {isProcessing ? (
          <span className="flex items-center justify-center">
            <CheckCircle className="animate-spin mr-2 h-5 w-5" />
            Processing...
          </span>
        ) : (
          `Pay $${totalPrice.toFixed(2)}`
        )}
      </Button>
    </div>
  );
}
