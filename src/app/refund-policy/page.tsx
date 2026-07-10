// src/app/refund-policy/page.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Refund Policy | Body Fitness Natural',
  description: 'Refund policy for Body Fitness Natural Aushadi. Read terms and conditions carefully before purchasing.',
};

export default function RefundPolicyPage() {
  return (
    <div className="herbal-bg min-h-screen px-4 pt-4 pb-8">
      <div className="max-w-lg mx-auto">

        <div className="text-center mb-6">
          <h1 className="text-white text-2xl font-bold">Refund Policy</h1>
          <p className="text-green-400 text-sm mt-1">Please read carefully before purchasing</p>
        </div>

        <div className="space-y-4">

          {/* Important notice */}
          <div className="bg-red-900/30 border border-red-700/40 rounded-2xl p-5">
            <h2 className="text-red-400 font-bold text-base mb-3">Important Notice</h2>
            <p className="text-red-200 text-sm leading-relaxed">
              This is a <strong>complete weight loss program</strong> (Product + Diet + Exercise).
              If any result is achieved — even 0.5 kg or 1 kg weight loss — <strong>NO REFUND will be given.</strong>
            </p>
          </div>

          {/* No refund conditions */}
          <div className="bg-black/50 border border-green-800/50 rounded-2xl p-5">
            <h2 className="text-red-400 font-bold text-base mb-3">NO Refund Will Be Given If:</h2>
            <ul className="space-y-2">
              {[
                'There is any weight loss (even 0.5 kg or 1 kg)',
                'The customer does not follow the diet plan or exercise routine 100%',
                'Before & after proof (with date and time) is not submitted',
                'The full 30-day course is not completed',
                'Weight is not measured under same conditions (same machine, same time)',
                'Weight change is due to temporary or water fluctuation',
                'Product is partially used, misused, or not used as instructed',
                'Customer ignores given instructions/advice',
              ].map((item) => (
                <li key={item} className="flex gap-2 text-green-200 text-xs leading-relaxed">
                  <span className="text-red-400 flex-shrink-0 mt-0.5">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Refund conditions */}
          <div className="bg-black/50 border border-green-800/50 rounded-2xl p-5">
            <h2 className="text-green-400 font-bold text-base mb-3">Refund Will Be Considered Only If:</h2>
            <ul className="space-y-2">
              {[
                'There is absolutely 0 kg change (no weight loss at all)',
                'The customer has strictly followed the complete program (diet + exercise + dosage)',
                'Genuine, unedited proof (photo/video) is submitted',
                'The claim is verified and approved by the company',
              ].map((item) => (
                <li key={item} className="flex gap-2 text-green-200 text-xs leading-relaxed">
                  <span className="text-green-400 flex-shrink-0 mt-0.5">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Claim rejected */}
          <div className="bg-black/50 border border-green-800/50 rounded-2xl p-5">
            <h2 className="text-red-400 font-bold text-base mb-3">Claim Will Be Rejected If:</h2>
            <ul className="space-y-2">
              {[
                'No proper proof is provided',
                'Diet or exercise was skipped',
                'Fake or edited proof is submitted',
                'Inconsistent weight measurements are found',
              ].map((item) => (
                <li key={item} className="flex gap-2 text-green-200 text-xs leading-relaxed">
                  <span className="text-red-400 flex-shrink-0 mt-0.5">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Final note */}
          <div className="bg-yellow-900/30 border border-yellow-600/40 rounded-2xl p-4">
            <h3 className="text-yellow-400 font-bold text-sm mb-2">Final Note</h3>
            <ul className="space-y-1.5 text-green-200 text-xs">
              <li>• Company&apos;s decision will be final and binding.</li>
              <li>• This policy is applicable only to genuine customers.</li>
              <li>• Refund is an exception, not a guarantee.</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}