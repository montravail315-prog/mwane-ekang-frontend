'use client';

import React, { useState } from 'react';
import { Users, Search, Filter, CheckCircle, XCircle, Clock, MapPin, Phone, Mail, AlertTriangle } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

export default function PassagersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'present' | 'absent' | 'pending'>('all');

  const passengers = [
    {
      id: 1,
      name: 'Jean Dupont',
      email: 'jean.dupont@email.com',
      phone: '+237 6 12 34 56 78',
      seat: '12A',
      status: 'present',
      ticketNumber: 'TK-2024-001234',
      boardingTime: '08:15',
      destination: 'Yaoundé',
      baggage: 2,
      specialNeeds: null
    },
    {
      id: 2,
      name: 'Marie Curie',
      email: 'marie.curie@email.com',
      phone: '+237 6 23 45 67 89',
      seat: '8B',
      status: 'present',
      ticketNumber: 'TK-2024-001235',
      boardingTime: '08:10',
      destination: 'Yaoundé',
      baggage: 1,
      specialNeeds: 'Mobilité réduite'
    },
    {
      id: 3,
      name: 'Albert Einstein',
      email: 'albert.einstein@email.com',
      phone: '+237 6 34 56 78 90',
      seat: '15C',
      status: 'absent',
      ticketNumber: 'TK-2024-001236',
      boardingTime: null,
      destination: 'Yaoundé',
      baggage: 3,
      specialNeeds: null
    },
    {
      id: 4,
      name: 'Isaac Newton',
      email: 'isaac.newton@email.com',
      phone: '+237 6 45 67 89 01',
      seat: '22D',
      status: 'pending',
      ticketNumber: 'TK-2024-001237',
      boardingTime: null,
      destination: 'Yaoundé',
      baggage: 1,
      specialNeeds: 'Allergie arachides'
    },
    {
      id: 5,
      name: 'Rosa Parks',
      email: 'rosa.parks@email.com',
      phone: '+237 6 56 78 90 12',
      seat: '5F',
      status: 'present',
      ticketNumber: 'TK-2024-001238',
      boardingTime: '08:20',
      destination: 'Yaoundé',
      baggage: 2,
      specialNeeds: null
    }
  ];

  const filteredPassengers = passengers.filter(passenger => {
    const matchesSearch = passenger.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         passenger.ticketNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         passenger.seat.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === 'all' || passenger.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present': return 'bg-emerald-100 text-emerald-700';
      case 'absent': return 'bg-red-100 text-red-700';
      case 'pending': return 'bg-amber-100 text-amber-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'present': return <CheckCircle className="w-4 h-4" />;
      case 'absent': return <XCircle className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      default: return null;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'present': return 'Présent';
      case 'absent': return 'Absent';
      case 'pending': return 'En attente';
      default: return status;
    }
  };

  const updatePassengerStatus = (passengerId: number, newStatus: 'present' | 'absent' | 'pending') => {
    // Logique pour mettre à jour le statut du passager
    console.log(`Passager ${passengerId} status updated to ${newStatus}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 mb-2">Liste des Passagers</h1>
        <p className="text-slate-600">Gestion des passagers pour le trajet Douala → Yaoundé</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-slate-400" />
            <div>
              <p className="text-xl font-black text-slate-900">{passengers.length}</p>
              <p className="text-sm text-slate-600">Total Passagers</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-emerald-600" />
            <div>
              <p className="text-xl font-black text-slate-900">
                {passengers.filter(p => p.status === 'present').length}
              </p>
              <p className="text-sm text-slate-600">Présents</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <XCircle className="w-5 h-5 text-red-600" />
            <div>
              <p className="text-xl font-black text-slate-900">
                {passengers.filter(p => p.status === 'absent').length}
              </p>
              <p className="text-sm text-slate-600">Absents</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-amber-600" />
            <div>
              <p className="text-xl font-black text-slate-900">
                {passengers.filter(p => p.status === 'pending').length}
              </p>
              <p className="text-sm text-slate-600">En attente</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Rechercher par nom, billet ou siège..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={filterStatus === 'all' ? 'primary' : 'outline'}
              onClick={() => setFilterStatus('all')}
              size="sm"
            >
              Tous
            </Button>
            <Button
              variant={filterStatus === 'present' ? 'primary' : 'outline'}
              onClick={() => setFilterStatus('present')}
              size="sm"
            >
              Présents
            </Button>
            <Button
              variant={filterStatus === 'absent' ? 'primary' : 'outline'}
              onClick={() => setFilterStatus('absent')}
              size="sm"
            >
              Absents
            </Button>
            <Button
              variant={filterStatus === 'pending' ? 'primary' : 'outline'}
              onClick={() => setFilterStatus('pending')}
              size="sm"
            >
              En attente
            </Button>
          </div>
        </div>
      </Card>

      {/* Passengers List */}
      <Card className="p-6">
        <div className="space-y-4">
          {filteredPassengers.map((passenger) => (
            <div key={passenger.id} className="border border-slate-200 rounded-xl p-4 hover:bg-slate-50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-black text-slate-900">{passenger.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(passenger.status)}`}>
                      {getStatusIcon(passenger.status)}
                      {getStatusText(passenger.status)}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-600">{passenger.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-600">{passenger.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-600">Siège {passenger.seat}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-600">
                        {passenger.baggage} bagage{passenger.baggage > 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>

                  {passenger.specialNeeds && (
                    <div className="mt-3 p-3 bg-amber-50 rounded-lg border border-amber-200">
                      <p className="text-sm font-medium text-amber-800">
                        <AlertTriangle className="w-4 h-4 inline mr-1" />
                        Besoins spéciaux: {passenger.specialNeeds}
                      </p>
                    </div>
                  )}

                  <div className="mt-3 text-xs text-slate-500">
                    Billet #{passenger.ticketNumber} • Destination: {passenger.destination}
                    {passenger.boardingTime && ` • Embarqué: ${passenger.boardingTime}`}
                  </div>
                </div>

                <div className="flex flex-col gap-2 ml-4">
                  {passenger.status === 'pending' && (
                    <>
                      <Button
                        size="sm"
                        onClick={() => updatePassengerStatus(passenger.id, 'present')}
                      >
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Présent
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updatePassengerStatus(passenger.id, 'absent')}
                      >
                        <XCircle className="w-4 h-4 mr-1" />
                        Absent
                      </Button>
                    </>
                  )}
                  {passenger.status === 'absent' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updatePassengerStatus(passenger.id, 'present')}
                    >
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Marquer présent
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
