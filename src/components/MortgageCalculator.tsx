import React, { useState } from 'react';
import { 
  X, 
  Calculator, 
  DollarSign, 
  Percent, 
  Calendar, 
  ShieldCheck, 
  Building2, 
  ArrowRight,
  Info
} from 'lucide-react';

interface MortgageCalculatorProps {
  isOpen?: boolean;
  onClose?: () => void;
  defaultPrice?: number;
}

export const MortgageCalculator: React.FC<MortgageCalculatorProps> = ({
  isOpen = true,
  onClose,
  defaultPrice = 450000
}) => {
  const [homePrice, setHomePrice] = useState(defaultPrice);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(6.65);
  const [loanTermYears, setLoanTermYears] = useState(30);
  const [annualTaxes, setAnnualTaxes] = useState(Math.round(defaultPrice * 0.012));
  const [annualInsurance, setAnnualInsurance] = useState(1400);
  const [monthlyHoa, setMonthlyHoa] = useState(0);

  if (!isOpen) return null;

  const downPaymentAmount = Math.round(homePrice * (downPaymentPercent / 100));
  const loanAmount = homePrice - downPaymentAmount;

  // Monthly Calculations
  const monthlyRate = interestRate / 100 / 12;
  const numPayments = loanTermYears * 12;
  
  const monthlyPI = monthlyRate > 0 
    ? Math.round((loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numPayments))) / (Math.pow(1 + monthlyRate, numPayments) - 1))
    : Math.round(loanAmount / numPayments);

  const monthlyTax = Math.round(annualTaxes / 12);
  const monthlyIns = Math.round(annualInsurance / 12);
  const monthlyPmi = downPaymentPercent < 20 ? Math.round((loanAmount * 0.007) / 12) : 0;
  const totalMonthly = monthlyPI + monthlyTax + monthlyIns + monthlyPmi + monthlyHoa;

  const totalCostOverLoan = (monthlyPI * numPayments) + (monthlyTax * numPayments) + (monthlyIns * numPayments) + (monthlyPmi * 60);
  const totalInterestPaid = (monthlyPI * numPayments) - loanAmount;

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      id="mortgage-calc-modal"
    >
      <div 
        className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#0F2C59] text-white">
          <div className="flex items-center gap-2.5">
            <Calculator className="w-5 h-5 text-amber-400" />
            <h3 className="font-serif font-bold text-lg">Dakota Plains Mortgage & Payment Estimator</h3>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Calculator Body */}
        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 max-h-[80vh] overflow-y-auto">
          {/* Inputs Column */}
          <div className="lg:col-span-7 space-y-5">
            {/* Home Price */}
            <div>
              <div className="flex justify-between text-xs font-bold text-slate-700 mb-1.5">
                <span>Home Purchase Price</span>
                <span className="text-[#0F2C59] font-extrabold text-sm">{formatCurrency(homePrice)}</span>
              </div>
              <input
                type="range"
                min="100000"
                max="2500000"
                step="5000"
                value={homePrice}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setHomePrice(val);
                  setAnnualTaxes(Math.round(val * 0.012));
                }}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
              />
            </div>

            {/* Down Payment */}
            <div>
              <div className="flex justify-between text-xs font-bold text-slate-700 mb-1.5">
                <span>Down Payment ({downPaymentPercent}%)</span>
                <span className="text-[#0F2C59] font-extrabold text-sm">{formatCurrency(downPaymentAmount)}</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 mb-2">
                {[5, 10, 15, 20].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setDownPaymentPercent(pct)}
                    className={`py-1 text-xs font-bold rounded border ${
                      downPaymentPercent === pct 
                        ? 'bg-amber-600 text-white border-amber-600' 
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
              <input
                type="range"
                min="3"
                max="50"
                step="1"
                value={downPaymentPercent}
                onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
              />
              {downPaymentPercent < 20 && (
                <p className="text-[11px] text-amber-800 mt-1 flex items-center gap-1">
                  <Info className="w-3 h-3" /> Down payments under 20% typically include Private Mortgage Insurance (PMI).
                </p>
              )}
            </div>

            {/* Loan Term & Rate */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Loan Term</label>
                <div className="flex gap-2">
                  {[15, 30].map((yrs) => (
                    <button
                      key={yrs}
                      type="button"
                      onClick={() => setLoanTermYears(yrs)}
                      className={`flex-1 py-2 text-xs font-bold rounded-lg border ${
                        loanTermYears === yrs 
                          ? 'bg-[#0F2C59] text-white border-[#0F2C59]' 
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      {yrs} Years
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Interest Rate (%)</label>
                <input
                  type="number"
                  step="0.05"
                  min="2.0"
                  max="15.0"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full p-2 text-sm font-bold text-slate-800 rounded-lg border border-slate-300 bg-white"
                />
              </div>
            </div>

            {/* Secondary Expenses */}
            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-100">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Annual Taxes</label>
                <input
                  type="number"
                  value={annualTaxes}
                  onChange={(e) => setAnnualTaxes(Number(e.target.value))}
                  className="w-full p-1.5 text-xs rounded border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Home Insurance/yr</label>
                <input
                  type="number"
                  value={annualInsurance}
                  onChange={(e) => setAnnualInsurance(Number(e.target.value))}
                  className="w-full p-1.5 text-xs rounded border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Monthly HOA</label>
                <input
                  type="number"
                  value={monthlyHoa}
                  onChange={(e) => setMonthlyHoa(Number(e.target.value))}
                  className="w-full p-1.5 text-xs rounded border border-slate-300"
                />
              </div>
            </div>
          </div>

          {/* Results Summary Column */}
          <div className="lg:col-span-5 bg-slate-50 p-5 rounded-xl border border-slate-200 flex flex-col justify-between space-y-5">
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-slate-500">
                Estimated Monthly Payment
              </span>
              <div className="text-3xl sm:text-4xl font-extrabold text-[#0F2C59] mt-1 tracking-tight">
                {formatCurrency(totalMonthly)}
                <span className="text-xs font-semibold text-slate-500"> / mo</span>
              </div>

              {/* Breakdown List */}
              <div className="mt-5 space-y-2.5 text-xs">
                <div className="flex justify-between py-1.5 border-b border-slate-200/80">
                  <span className="flex items-center gap-2 text-slate-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0F2C59]" />
                    Principal & Interest:
                  </span>
                  <span className="font-bold text-slate-900">{formatCurrency(monthlyPI)}</span>
                </div>

                <div className="flex justify-between py-1.5 border-b border-slate-200/80">
                  <span className="flex items-center gap-2 text-slate-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-600" />
                    Property Taxes:
                  </span>
                  <span className="font-bold text-slate-900">{formatCurrency(monthlyTax)}</span>
                </div>

                <div className="flex justify-between py-1.5 border-b border-slate-200/80">
                  <span className="flex items-center gap-2 text-slate-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                    Homeowners Insurance:
                  </span>
                  <span className="font-bold text-slate-900">{formatCurrency(monthlyIns)}</span>
                </div>

                {monthlyPmi > 0 && (
                  <div className="flex justify-between py-1.5 border-b border-slate-200/80">
                    <span className="flex items-center gap-2 text-slate-600">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                      Mortgage Insurance (PMI):
                    </span>
                    <span className="font-bold text-slate-900">{formatCurrency(monthlyPmi)}</span>
                  </div>
                )}

                {monthlyHoa > 0 && (
                  <div className="flex justify-between py-1.5 border-b border-slate-200/80">
                    <span className="flex items-center gap-2 text-slate-600">
                      <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                      HOA Dues:
                    </span>
                    <span className="font-bold text-slate-900">{formatCurrency(monthlyHoa)}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Total Loan Metrics */}
            <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs space-y-1.5">
              <div className="flex justify-between text-slate-600">
                <span>Loan Principal Amount:</span>
                <span className="font-semibold text-slate-800">{formatCurrency(loanAmount)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Total Lifetime Interest:</span>
                <span className="font-semibold text-slate-800">{formatCurrency(totalInterestPaid)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
