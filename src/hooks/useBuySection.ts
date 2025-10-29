
import { useState } from 'react';
// Database hooks removed - using mock data


export const useBuySection = () => {
  const [selectedEdition, setSelectedEdition] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedAccessories, setSelectedAccessories] = useState<string[]>([]);
  const [engravingText, setEngravingText] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('online');
  const [isPaymentMethodLocked, setIsPaymentMethodLocked] = useState(false);
  const [isEngravingModalOpen, setIsEngravingModalOpen] = useState(false);
  const [privacyPreference, setPrivacyPreference] = useState(false);

  // Mock data since database hooks were removed
  const editions = [
    { value: 'standard', name: 'Standard Edition', price: 2500 },
    { value: 'premium', name: 'Premium Edition', price: 3500 }
  ];
  const accessories = [
    { name: 'Straw Cap', price: 200 },
    { name: 'Cleaning Kit', price: 150 }
  ];
  const loadingProducts = false;
  const loadingAccessories = false;
  const productsError = null;
  const accessoriesError = null;
  // Order submission functionality removed
  const orderMutation = {
    mutate: (data: any) => {
      console.log('Order submission disabled:', data);
      alert('Order functionality has been disabled. This is now a display-only website.');
    },
    isLoading: false,
    error: null
  };

  const handleAccessoryToggle = (accessory: string) => {
    if (!selectedColor) return;
    setSelectedAccessories(prev => 
      prev.includes(accessory) 
        ? prev.filter(a => a !== accessory) 
        : [...prev, accessory]
    );
  };

  const handleEngravingChange = (text: string) => {
    setEngravingText(text);
    
    if (text.trim()) {
      // If engraving text exists, force online payment and lock the option
      setPaymentMethod('online');
      setIsPaymentMethodLocked(true);
    } else {
      // If engraving text is removed, unlock payment options
      setIsPaymentMethodLocked(false);
    }
  };

  const handlePaymentMethodChange = (method: string) => {
    // Only allow change if payment method is not locked due to engraving
    if (!isPaymentMethodLocked) {
      setPaymentMethod(method);
    }
  };

  const handleOrderSubmit = () => {
    console.log('=== ORDER SUBMIT STARTED ===');
    console.log('Payment method:', paymentMethod);
    
    const basePrice = selectedEdition ? (editions.find(e => e.value === selectedEdition)?.price || 0) : 0;
    const accessoriesPrice = selectedAccessories.reduce((total, accessory) => {
      const item = accessories.find(a => a.name === accessory);
      return total + (item?.price || 0);
    }, 0);
    const engravingPrice = engravingText ? 150 : 0;
    const deliveryFee = paymentMethod === 'cod' ? 100 : 0;
    const subtotal = basePrice + accessoriesPrice + engravingPrice;
    const totalPrice = subtotal + deliveryFee;

    const orderData = {
      customerName,
      customerPhone,
      customerEmail,
      customerAddress,
      selectedEdition,
      selectedColor,
      selectedAccessories,
      engravingText,
      paymentMethod,
      subtotal,
      deliveryFee,
      totalAmount: totalPrice,
      privacyPreference
    };
    
    console.log('Order data:', orderData);
    console.log('=== ORDER SUBMISSION DISABLED ===');
    
    orderMutation.mutate(orderData);
  };

  return {
    // State
    selectedEdition,
    selectedColor,
    selectedAccessories,
    engravingText,
    customerName,
    customerPhone,
    customerEmail,
    customerAddress,
    paymentMethod,
    isEngravingModalOpen,
    isPaymentMethodLocked,
    privacyPreference,
    // Data
    editions,
    accessories,
    loadingProducts,
    loadingAccessories,
    productsError,
    accessoriesError,
    orderMutation,
    // Actions
    setSelectedEdition,
    setSelectedColor,
    handleEngravingChange,
    setCustomerName,
    setCustomerPhone,
    setCustomerEmail,
    setCustomerAddress,
    handlePaymentMethodChange,
    setIsEngravingModalOpen,
    handleAccessoryToggle,
    handleOrderSubmit,
    setPrivacyPreference
  };
};
