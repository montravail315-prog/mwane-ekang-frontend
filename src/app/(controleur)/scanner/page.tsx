'use client';

import React, { useState } from 'react';
import { QrCode, Camera, CheckCircle, XCircle, AlertTriangle, User, Calendar, MapPin } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function ScannerPage() {
  const [scanResult, setScanResult] = useState<'success' | 'error' | null>(null);
  const [ticketData, setTicketData] = useState<any>(null);

  const handleScan = (result: 'success' | 'error') => {
    setScanResult(result);
    if (result === 'success') {
      setTicketData({
        id: 'TK-2024-001234',
        passenger: 'Jean Dupont',
        route: 'Douala → Yaoundé',
        date: '2024-01-19',
        seat: '12A',
        status: 'valid'
      });
    }
    setTimeout(() => {
      setScanResult(null);
      setTicketData(null);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 mb-2">Scanner de Billets</h1>
        <p className="text-slate-600">Scannez les QR codes pour valider les billets</p>
      </div>

      {/* Scanner Interface */}
      <Card className="p-6">
        <div className="flex flex-col items-center">
          <div className="w-64 h-64 bg-slate-100 rounded-2xl flex items-center justify-center mb-6 relative">
            <QrCode className="w-24 h-24 text-slate-400" />
            <div className="absolute inset-0 border-2 border-dashed border-slate-300 rounded-2xl"></div>
            {scanResult && (
              <div className={`absolute inset-0 flex items-center justify-center rounded-2xl ${
                scanResult === 'success' ? 'bg-emerald-500/90' : 'bg-red-500/90'
              }`}>
                {scanResult === 'success' ? (
                  <CheckCircle className="w-16 h-16 text-white" />
                ) : (
                  <XCircle className="w-16 h-16 text-white" />
                )}
              </div>
            )}
          </div>

          <div className="flex gap-3 mb-4">
            <Button 
              onClick={() => handleScan('success')}
              className="flex-1"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Simuler Scan Valide
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleScan('error')}
              className="flex-1"
            >
              <XCircle className="w-4 h-4 mr-2" />
              Simuler Scan Invalide
            </Button>
          </div>

          <p className="text-sm text-slate-500 text-center">
            Positionnez le QR code dans le cadre pour le scanner
          </p>
        </div>
      </Card>

      {/* Ticket Information */}
      {ticketData && (
        <Card className="p-6 border-emerald-200 bg-emerald-50">
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle className="w-6 h-6 text-emerald-600" />
            <h3 className="text-lg font-black text-slate-900">Billet Valide</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-slate-400" />
              <div>
                <p className="text-sm text-slate-500">Passager</p>
                <p className="font-medium text-slate-900">{ticketData.passenger}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-slate-400" />
              <div>
                <p className="text-sm text-slate-500">Trajet</p>
                <p className="font-medium text-slate-900">{ticketData.route}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-slate-400" />
              <div>
                <p className="text-sm text-slate-500">Date</p>
                <p className="font-medium text-slate-900">{ticketData.date}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <QrCode className="w-5 h-5 text-slate-400" />
              <div>
                <p className="text-sm text-slate-500">Siège</p>
                <p className="font-medium text-slate-900">{ticketData.seat}</p>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Recent Scans */}
      <Card className="p-6">
        <h3 className="text-lg font-black text-slate-900 mb-4">Scans Récents</h3>
        <div className="space-y-3">
          {[
            { id: 'TK-2024-001233', passenger: 'Marie Curie', time: 'Il y a 2 minutes', status: 'valid' },
            { id: 'TK-2024-001232', passenger: 'Albert Einstein', time: 'Il y a 5 minutes', status: 'valid' },
            { id: 'TK-2024-001231', passenger: 'Isaac Newton', time: 'Il y a 10 minutes', status: 'invalid' },
          ].map((scan, index) => (
            <div key={index} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                scan.status === 'valid' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'
              }`}>
                {scan.status === 'valid' ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  <XCircle className="w-5 h-5" />
                )}
              </div>
              <div className="flex-1">
                <p className="font-medium text-slate-900">{scan.passenger}</p>
                <p className="text-sm text-slate-500">{scan.id} • {scan.time}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Instructions */}
      <Card className="p-6 bg-amber-50 border-amber-200">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-slate-900 mb-2">Instructions</h4>
            <ul className="text-sm text-slate-600 space-y-1">
              <li>• Assurez-vous d'avoir une bonne luminosité pour scanner</li>
              <li>• Maintenez le téléphone stable pendant le scan</li>
              <li>• Vérifiez que le QR code n'est pas endommagé</li>
              <li>• En cas de problème, vérifiez manuellement le numéro de billet</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
