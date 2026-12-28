/* =====================================================================
   ROOT LAYOUT — Samsung Experience Store Ambala Cantt (SmartCafe)
   Shop No. 5499, Nicholson Road, opposite Bank of Maharashtra, Sadar Bazar
   ===================================================================== */

export const metadata = {
  title: "Samsung Experience Store Ambala Cantt | AI Review Generator",
  description:
    "Share your experience with Samsung Experience Store at Shop No. 5499, Nicholson Road, opposite Bank of Maharashtra, Sadar Bazar, Ambala Cantt — Galaxy S Series, Z Fold & Z Flip, Galaxy A, M & F Series smartphones, live hands-on demos, genuine sealed stock, EMI & exchange offers and original Samsung accessories.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          padding: 0,
          backgroundColor: "#f8f3ec",
        }}
      >
        {children}
      </body>
    </html>
  );
}
