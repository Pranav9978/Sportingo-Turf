import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const generateReceipt = (bookingData, paymentData) => {

  const doc = new jsPDF();

  // ================= HEADER =================
  doc.setFontSize(22);
  doc.setTextColor(40,40,40);
  doc.text("TURF BOOKING RECEIPT", 105, 20, { align: "center" });

  doc.setFontSize(10);
  doc.text("Sportingo Turf Management", 105, 28, { align: "center" });
  doc.text("Thank you for your booking!", 105, 34, { align: "center" });

  doc.setLineWidth(0.5);
  doc.line(20, 38, 190, 38);

  // ================= BOOKING INFO =================
  autoTable(doc, {
    startY: 45,
    theme: "grid",
    head: [["Booking Details", "Information"]],
    body: [
      ["Booking ID", `#${bookingData.bookingId}`],
      ["Customer Name", bookingData.customerName],
      ["Phone", bookingData.customerPhone || "N/A"],
      ["Email", bookingData.customerEmail || "N/A"]
    ]
  });

  // ================= SLOT INFO =================
  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 10,
    theme: "grid",
    head: [["Slot Details", "Information"]],
    body: [
      ["Date", bookingData.bookingDate],
      ["Time", `${bookingData.startTime} - ${bookingData.endTime}`],
      ["Court Type", bookingData.courtType]
    ]
  });

  // ================= PAYMENT INFO =================
  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 10,
    theme: "grid",
    head: [["Payment Details", "Information"]],
    body: [
      ["Amount Paid", `₹${bookingData.amount}`],
      ["Payment Mode", paymentData.paymentMode],
      ["Transaction ID", paymentData.transactionId || "CASH_PAYMENT"]
    ]
  });

  // ================= PAYMENT STATUS =================
  doc.setFontSize(16);
  doc.setTextColor(0,150,0);
  doc.text("PAYMENT CONFIRMED ✔", 105, doc.lastAutoTable.finalY + 20, { align: "center" });

  // ================= FOOTER =================
  doc.setTextColor(0,0,0);
  doc.setFontSize(10);

  doc.text(
    `Generated on: ${new Date().toLocaleString()}`,
    105,
    doc.lastAutoTable.finalY + 30,
    { align: "center" }
  );

  doc.text(
    "Please carry this receipt during your visit.",
    105,
    doc.lastAutoTable.finalY + 36,
    { align: "center" }
  );

  return doc;
};


// ================= DOWNLOAD RECEIPT =================
export const downloadReceipt = (bookingData, paymentData) => {

  const doc = generateReceipt(bookingData, paymentData);

  doc.save(`Turf_Receipt_${bookingData.bookingId}.pdf`);

};


// ================= PREVIEW RECEIPT =================
export const previewReceipt = (bookingData, paymentData) => {

  const doc = generateReceipt(bookingData, paymentData);

  return doc.output("bloburl");

};