'use client';

import React, { useState } from 'react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { parcelService } from '@/features/parcels/services/parcel.service';
import { Parcel } from '@/features/parcels/types';
import { formatPrice } from '@/utils/formatters';

export default function BilletterieColisPage() {
  const [step, setStep] = useState<'FORM' | 'CONFIRM'>('FORM');
  const [parcel, setParcel] = useState<Parcel | null>(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    senderName: '',
    senderPhone: '',
    recipientName: '',
    recipientPhone: '',
    destinationCity: '',
    nature: '',
    weight: 1,
    value: 0
  });

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await parcelService.register(formData);
      setParcel(result);
      setStep('CONFIRM');
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-4xl mx-auto py-6 px-4 pb-24">
      <div className="text-center mb-10">
         <h1 className="text-3xl font-black text-slate-900 font-display">Service Fret & Colis</h1>
         <p className="text-slate-500 font-medium tracking-tight">Enregistrez un nouvel envoi pour expédition immédiate.</p>
      </div>

      {step === 'FORM' ? (
        <form onSubmit={handleRegister} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           {/* Section Expéditeur/Destinataire */}
           <div className="bg-white p-8 rounded-4xl border border-slate-100 shadow-sm space-y-6">
              <h2 className="text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
                 <span className="w-8 h-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center text-sm">1</span>
                 Contacts
              </h2>
              <div className="space-y-4">
                 <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Expéditeur</p>
                 <Input 
                   label="Nom Complet" 
                   placeholder="Jean-Marc Ekang" 
                   required 
                   value={formData.senderName}
                   onChange={e => handleChange('senderName', e.target.value)}
                 />
                 <Input 
                   label="Téléphone" 
                   placeholder="+241 07 00 00 00" 
                   required 
                   value={formData.senderPhone}
                   onChange={e => handleChange('senderPhone', e.target.value)}
                 />
              </div>
              <div className="h-px bg-slate-50 my-6"></div>
              <div className="space-y-4">
                 <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Destinataire</p>
                 <Input 
                   label="Nom Complet" 
                   placeholder="Cynthia Ngone" 
                   required 
                   value={formData.recipientName}
                   onChange={e => handleChange('recipientName', e.target.value)}
                 />
                 <Input 
                   label="Téléphone" 
                   placeholder="+241 06 00 00 00" 
                   required 
                   value={formData.recipientPhone}
                   onChange={e => handleChange('recipientPhone', e.target.value)}
                 />
                 <Input 
                   label="Ville Destination" 
                   placeholder="Oyem" 
                   required 
                   value={formData.destinationCity}
                   onChange={e => handleChange('destinationCity', e.target.value)}
                 />
              </div>
           </div>

           {/* Section Colis & Prix */}
           <div className="space-y-8">
              <div className="bg-white p-8 rounded-4xl border border-slate-100 shadow-sm space-y-6">
                 <h2 className="text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center text-sm">2</span>
                    Détails Colis
                 </h2>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                       <Input 
                         label="Nature du contenu" 
                         placeholder="Documents, Vêtements, Pièces auto..." 
                         required 
                         value={formData.nature}
                         onChange={e => handleChange('nature', e.target.value)}
                       />
                    </div>
                    <Input 
                      label="Poids (kg)" 
                      type="number" 
                      placeholder="2" 
                      required 
                      value={formData.weight}
                      onChange={e => handleChange('weight', parseFloat(e.target.value))}
                    />
                    <Input 
                      label="Valeur (F)" 
                      type="number" 
                      placeholder="25000" 
                      required 
                      value={formData.value}
                      onChange={e => handleChange('value', parseFloat(e.target.value))}
                    />
                 </div>
                 
                 <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100">
                    <div className="flex justify-between items-center mb-2">
                       <span className="text-sm font-bold text-blue-900">Estimation Frais</span>
                       <span className="text-2xl font-black text-blue-900 tracking-tighter">
                         {formatPrice(formData.weight * 2000 + (formData.value * 0.05))}
                       </span>
                    </div>
                    <p className="text-[10px] text-blue-600 font-black uppercase tracking-widest">Délai estimé : 24-48h</p>
                 </div>
              </div>

              <Button 
                type="submit" 
                size="lg" 
                isLoading={loading}
                className="w-full bg-slate-900 text-white h-16 rounded-2xl font-black text-lg shadow-xl shadow-slate-200"
              >
                 ENREGISTRER L&apos;EXPÉDITION
              </Button>
           </div>
        </form>
      ) : (
        <div className="max-w-md mx-auto bg-white p-10 rounded-4xl border border-slate-100 shadow-2xl text-center space-y-8 animate-in zoom-in-95 duration-300">
           <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center text-4xl mx-auto shadow-inner">
              ✅
           </div>
           <div>
              <h2 className="text-2xl font-black text-slate-900 mb-2">Expédition Enregistrée</h2>
              <p className="text-slate-500 font-medium">Bordereau prêt pour l&apos;étiquetage.</p>
           </div>

           <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">N° de Suivi (Tracking)</p>
              <p className="text-3xl font-black text-indigo-600 tracking-widest font-mono">{parcel?.trackingNumber}</p>
           </div>

           <div className="space-y-3">
              <Button size="lg" className="w-full bg-slate-900 text-white rounded-2xl h-14 font-black">
                 🖨 IMPRIMER L&apos;ÉTIQUETTE
              </Button>
              <Button variant="outline" onClick={() => setStep('FORM')} className="w-full border-slate-200 text-slate-400 h-14 font-black hover:text-slate-900">
                 NOUVEL ENVOI
              </Button>
           </div>
        </div>
      )}
    </div>
  );
}
