import { useState } from "react";

// Komponen Ikon Pembayaran
const GopayIcon = () => (
  <img src="/gambar/gopay-integration.png" alt="G" className="h-5" />
);
const ShopeePayIcon = () => (
  <img src="/gambar/shopee.png" alt="S" className="h-7" />
);
const DanaIcon = () => (
  <img src="/gambar/dana.png" alt="Dana" className="h-5" />
);

export default function TopUpModal({ isOpen, onClose, mode = "organisasi" }) {
  const [amount, setAmount] = useState<number>(0);
  const [selectedPayment, setSelectedPayment] = useState("Gopay");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const presetAmounts = [
    10000, 15000, 20000, 25000, 30000, 40000, 45000, 50000,
  ];
  const paymentMethods = [
    { id: "Gopay", name: "Gopay", icon: <GopayIcon /> },
    { id: "ShopeePay", name: "ShopeePay", icon: <ShopeePayIcon /> },
    { id: "Dana", name: "Dana", icon: <DanaIcon /> },
  ];

  const formatRupiah = (number: number) =>
    `Rp.${new Intl.NumberFormat("id-ID").format(number)}`;

  const handleTopUp = async () => {
    try {
      setLoading(true);
      const auth = getAuth();
      const user = auth.currentUser;
      if (!user) throw new Error("Belum login");

      const endpoint =
        mode === "organisasi"
          ? "http://localhost:8010/topup_organisasi"
          : "http://localhost:8010/topup";

      const bodyData =
        mode === "organisasi"
          ? { organisasiId: user.uid, jumlah: amount }
          : { userId: user.uid, jumlah: amount, method: selectedPayment };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bodyData),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Top up gagal");

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1500);
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 font-sans">
      <div className="bg-white rounded-lg border border-gray-200 shadow-lg w-full max-w-lg relative">
        {/* Tombol 'X' */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-[#2566B2]/50 border border-[#03254C] hover:bg-[#2566B2]/70 rounded-lg p-1.5 transition-colors z-10"
          aria-label="Tutup modal"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Bagian Header dengan Card Biru */}
        <div className="pt-12 px-5 pb-1">
          {/* Card Biru */}
          <div className="bg-[#0D284D] text-white rounded-xl p-5">
            <div className="flex flex-col space-y-2">
              <label className="text-sm opacity-80">Saldo</label>
              <p className="text-base font-bold">Rp.500.000</p>
              <div className="pt-2">
                <hr className="border-t border-white/90" />
              </div>
            </div>
          </div>
        </div>

        {/* Bagian Top Up */}
        {/* PERUBAHAN DI SINI: Mengatur padding atas menjadi 0 (pt-0) */}
        <div className="px-4 pt-0 space-y-3">
          {" "}
          {/* Mengubah 'p-4' menjadi 'px-4 pt-0' */}
          <div className="space-y-1.5">
            <h2 className="text-xl font-bold text-gray-800">Top Up</h2>
            <label
              htmlFor="nominal"
              className="text-xs font-medium text-gray-600"
            >
              Enter Amount
            </label>
            <input
              id="nominal"
              type="text"
              value={amount === 0 ? "" : formatRupiah(amount)}
              onChange={(e) => {
                const cleanedValue = e.target.value.replace(/[^0-9]/g, "");
                setAmount(cleanedValue === "" ? 0 : parseInt(cleanedValue, 10));
              }}
              placeholder="Nominal"
              className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {presetAmounts.map((preset) => (
              <button
                key={preset}
                onClick={() => setAmount(preset)}
                className={`border rounded-lg py-1.5 text-xs transition-colors ${
                  amount === preset
                    ? "bg-green-100 border-green-500 font-semibold"
                    : "border-gray-300 hover:bg-gray-50"
                }`}
              >
                {formatRupiah(preset).replace("Rp.", "")}
              </button>
            ))}
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-600">
              Select Payment Method
            </label>
            <div className="border border-gray-200 rounded-lg">
              {paymentMethods.map((method, index) => (
                <div
                  key={method.id}
                  onClick={() => setSelectedPayment(method.id)}
                  className={`flex items-center justify-between p-2.5 cursor-pointer ${
                    index < paymentMethods.length - 1
                      ? "border-b border-gray-200"
                      : ""
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    {method.icon}
                    <span className="text-sm text-gray-700">{method.name}</span>
                  </div>
                  <div
                    className={`w-4 h-4 border-2 rounded-full flex items-center justify-center ${
                      selectedPayment === method.id
                        ? "border-green-500"
                        : "border-gray-300"
                    }`}
                  >
                    {selectedPayment === method.id && (
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 pt-2">
          <button
            disabled={loading || amount <= 0}
            onClick={handleTopUp}
            className="w-full bg-green-600 text-white font-bold py-2.5 rounded-lg hover:bg-green-700 transition-colors text-sm"
          >
            {loading ? "Memproses..." : success ? "Berhasil!" : "Top Up"}
          </button>
        </div>
      </div>
    </div>
  );
}
