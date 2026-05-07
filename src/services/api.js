import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Suppress 404 errors for optional endpoints (payments)
api.interceptors.request.use((config) => {
  // For payments endpoint, treat all 4xx responses as success (not errors)
  if (config.url === "/payments") {
    config.validateStatus = (status) => status < 500; // Accept all responses < 500
  }
  return config;
});

// Handle 404 on optional endpoints gracefully
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // For 404 on payments endpoint, treat as success
    if (error.response?.status === 404 && error.config?.url === "/payments") {
      return Promise.resolve(error.response);
    }
    return Promise.reject(error);
  }
);

// Booking API methods
export const bookingAPI = {
  createBooking: (slotId, bookingData) => {
    console.log(`Creating booking for slot ${slotId} with data:`, bookingData);
    return api.post(`/bookings/create/${slotId}`, bookingData);
  },
  
  // Alternative endpoints to try if the main one fails
  createBookingAlternative: (slotId, bookingData) => {
    return api.post(`/api/bookings/create/${slotId}`, bookingData);
  },
  
  createBookingV2: (bookingData) => {
    return api.post('/bookings', { ...bookingData, slotId: bookingData.slotId });
  }
};

// Payment API methods
export const paymentAPI = {
  createPayment: (bookingId, paymentData) => {
    console.log(`Creating payment for booking ${bookingId} with data:`, paymentData);
    return api.post(`/payments/create/${bookingId}`, paymentData);
  },
  
  // Alternative endpoints to try if the main one fails
  createPaymentAlternative: (bookingId, paymentData) => {
    return api.post(`/api/payments/create/${bookingId}`, paymentData);
  },
  
  createPaymentV2: (paymentData) => {
    return api.post('/payments', paymentData);
  }
};

export default api;

