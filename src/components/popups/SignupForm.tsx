'use client';
// src/components/popups/SignupForm.tsx
import { useForm } from 'react-hook-form';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { saveLead, saveUserProfile } from '../../lib/firestore';
import toast from 'react-hot-toast';

type SignupData = {
  name: string;
  phone: string;
  email: string;
  age: string;
  city: string;
  state: string;
  address: string;
};

export function SignupForm({ onSuccess }: { onSuccess: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<SignupData>();

  const onSubmit = async (data: SignupData) => {
    try {
      const email = data.email?.trim() ? data.email.trim() : `${data.phone}@atherbal.com`;

      const userCred = await createUserWithEmailAndPassword(auth, email, data.phone);
      const uid = userCred.user.uid;

      await saveUserProfile({ uid, ...data });

      await saveLead({
        uid,
        name: data.name,
        phone: data.phone,
        email: data.email || '',
        age: data.age,
        city: data.city,
        state: data.state,
        address: data.address,
        leadType: 'registration',
        source: 'registration_popup',
        utmSource:
          typeof window !== 'undefined'
            ? new URLSearchParams(window.location.search).get('utm_source') || 'direct'
            : 'direct',
        utmCampaign:
          typeof window !== 'undefined'
            ? new URLSearchParams(window.location.search).get('utm_campaign') || ''
            : '',
        contacted: false,
        createdAt: new Date(),
      });

      toast.success('Welcome! You now have full access. 🌿');
      onSuccess();
    } catch (err: unknown) {
      const error = err as { code?: string };
      if (error.code === 'auth/email-already-in-use') {
        toast.error('Already registered! Please login instead.');
      } else {
        toast.error('Something went wrong. Please try again.');
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-2.5">

      <div>
        <label className="text-gray-600 text-xs font-medium block mb-1">Full Name *</label>
        <input
          {...register('name', { required: 'Name is required' })}
          placeholder="Your full name"
          className="input-field"
        />
        {errors.name && <p className="text-red-500 text-xs mt-0.5">{errors.name.message}</p>}
      </div>

      <div>
        <label className="text-gray-600 text-xs font-medium block mb-1">Mobile Number *</label>
        <input
          {...register('phone', {
            required: 'Mobile number is required',
            minLength: { value: 10, message: 'Enter 10 digits' },
            maxLength: { value: 10, message: 'Enter 10 digits' },
          })}
          placeholder="10-digit mobile number"
          type="tel"
          inputMode="numeric"
          maxLength={10}
          className="input-field"
        />
        {errors.phone && <p className="text-red-500 text-xs mt-0.5">{errors.phone.message}</p>}
      </div>

      <div>
        <label className="text-gray-600 text-xs font-medium block mb-1">Email (optional)</label>
        <input
          {...register('email')}
          placeholder="your@email.com"
          type="email"
          className="input-field"
        />
      </div>

      <div>
        <label className="text-gray-600 text-xs font-medium block mb-1">Age *</label>
        <input
          {...register('age', { required: 'Age is required' })}
          placeholder="Your age"
          type="number"
          inputMode="numeric"
          className="input-field"
        />
        {errors.age && <p className="text-red-500 text-xs mt-0.5">{errors.age.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-gray-600 text-xs font-medium block mb-1">City *</label>
          <input
            {...register('city', { required: true })}
            placeholder="Your city"
            className="input-field"
          />
        </div>
        <div>
          <label className="text-gray-600 text-xs font-medium block mb-1">State *</label>
          <input
            {...register('state', { required: true })}
            placeholder="Your state"
            className="input-field"
          />
        </div>
      </div>

      <div>
        <label className="text-gray-600 text-xs font-medium block mb-1">Full Address</label>
        <textarea
          {...register('address')}
          placeholder="House no, street, locality..."
          className="input-field"
          rows={2}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-green-700 text-white font-bold py-3 rounded-xl
                   hover:bg-green-800 transition disabled:opacity-60"
      >
        {isSubmitting ? '🏺 Registering...' : 'Get Free Access Now →'}
      </button>

      <p className="text-xs text-gray-400 text-center">
        🔒 Your information is safe with us. No spam ever.
      </p>
    </form>
  );
}