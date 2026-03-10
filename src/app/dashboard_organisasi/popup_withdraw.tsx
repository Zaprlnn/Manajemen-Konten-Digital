import { useState } from "react";
import { useRouter } from "next/navigation"; // Import useRouter untuk Next.js App Router

// Komponen Ikon Edit (untuk kartu bank)
const EditIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5 text-gray-400 hover:text-gray-200 transition-colors"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z"
    />
  </svg>
);

export default function WithdrawModal({ isOpen, onClose }) {
  const [amount, setAmount] = useState<number>(0);
  const router = useRouter(); // Inisialisasi router di sini

  const presetAmounts = [
    10000, 15000, 20000, 25000, 30000, 40000, 45000, 50000,
  ];

  const bankAccount = {
    bankName: "BANK BCA",
    accountNumber: "0090909090909",
    accountHolder: "Aprian Vensi Septiana",
  };

  const formatRupiah = (number: number) =>
    `Rp.${new Intl.NumberFormat("id-ID").format(number)}`;

  if (!isOpen) return null;

  // Fungsi yang akan dipanggil saat tombol edit diklik
  const handleEditBankClick = () => {
    // Ganti '/dashboard/edit-bank-account' dengan path sebenarnya ke halaman edit bank Anda
    router.push("/dashboard/edit-bank-account");
    onClose(); // Opsional: tutup modal setelah navigasi
  };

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

        {/* Bagian Header dengan Card Biru Saldo */}
        <div className="pt-13 px-5 pb-3">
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

        {/* Bagian Withdraw (Input Nominal & Presets) */}
        <div className="px-4 pt-2 space-y-2">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-gray-800">Withdraw</h2>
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

          {/* Bagian Transfer Dana (Kartu Bank & Peringatan) */}
          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-600">
              The balance will be transferred to
            </label>
            <div className="bg-[#0D284D] text-white rounded-xl p-4 relative">
              <div className="flex flex-col text-sm space-y-0.5">
                <p className="font-bold">{bankAccount.bankName}</p>
                <p className="opacity-90">{bankAccount.accountNumber}</p>
                <p className="opacity-90">{bankAccount.accountHolder}</p>
              </div>
              <button
                onClick={handleEditBankClick} // Panggil fungsi navigasi saat tombol diklik
                className="absolute top-4 right-4 p-1.5 rounded-lg transition-colors"
                aria-label="Edit bank account"
              >
                <EditIcon />
              </button>
            </div>
            <p className="text-xs text-red-500 pt-1">
              Pastikan data bank sudah benar agar saldo bisa ditarik.
            </p>
          </div>
        </div>

        {/* Tombol Withdraw */}
        <div className="p-4 pt-1">
          <button className="w-full bg-green-600 text-white font-bold py-2.5 rounded-lg hover:bg-green-700 transition-colors text-sm">
            Withdraw
          </button>
        </div>
      </div>
    </div>
  );
}