import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { MapPin, Clock, User, Award, CheckCircle2, Package } from 'lucide-react';
import { Donation } from '../services/api';

interface DonationTrackingProps {
  donation: Donation;
}

export const DonationTracking: React.FC<DonationTrackingProps> = React.memo(({ donation }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500';
      case 'assigned':
        return 'bg-blue-500';
      case 'picked_up':
        return 'bg-purple-500';
      case 'in_transit':
        return 'bg-indigo-500';
      case 'delivered':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusStep = (status: string) => {
    const steps = ['pending', 'assigned', 'picked_up', 'in_transit', 'delivered'];
    return steps.indexOf(status) + 1;
  };

  const currentStep = getStatusStep(donation.status);
  const totalSteps = 5;

  const steps = [
    { id: 1, name: 'Donation Created', icon: Package, description: 'Food item listed' },
    { id: 2, name: 'Volunteer Assigned', icon: User, description: 'Volunteer on the way' },
    { id: 3, name: 'Picked Up', icon: CheckCircle2, description: 'Collected from your location' },
    { id: 4, name: 'In Transit', icon: MapPin, description: 'Being delivered' },
    { id: 5, name: 'Delivered', icon: Award, description: 'Reached beneficiary' },
  ];

  return (
    <Card className="shadow-2xl hover:shadow-green-500/30 hover:-translate-y-2 transition-all bg-gradient-to-br from-white via-gray-50 to-gray-100 border-2 border-gray-200">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg text-gray-900">Live Tracking</CardTitle>
          <Badge className={`${getStatusColor(donation.status)} text-white`}>
            {donation.status.replace('_', ' ').toUpperCase()}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Progress Bar */}
        <div className="relative">
          <div className="flex justify-between mb-2">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`flex flex-col items-center ${
                  step.id <= currentStep ? 'opacity-100' : 'opacity-40'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    step.id < currentStep
                      ? 'bg-green-400 text-white'
                      : step.id === currentStep
                      ? `${getStatusColor(donation.status)} text-white animate-pulse`
                    : 'bg-gray-400 text-gray-600'
                  }`}
                >
                  <step.icon className="h-5 w-5" />
                </div>
              </div>
            ))}
          </div>
          <div className="absolute top-5 left-5 right-5 h-1 bg-gray-300 -z-10">
            <div
              className={`h-full ${getStatusColor(donation.status)} transition-all duration-500`}
              style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
            />
          </div>
        </div>

        {/* Step Details */}
        <div className="space-y-3">
          {steps.map((step) => (
            <div
              key={step.id}
              className={`p-3 rounded-lg transition-all border-2 shadow-md ${
                step.id === currentStep
                  ? 'bg-gradient-to-br from-blue-50 to-blue-100 border-blue-300 shadow-blue-500/20'
                  : step.id < currentStep
                  ? 'bg-gradient-to-br from-green-50 to-green-100 border-green-300 shadow-green-500/20'
                  : 'bg-gradient-to-br from-gray-100 to-gray-200 border-gray-300 shadow-gray-300/20 opacity-50'
              }`}
            >
              <div className="flex items-center gap-3 text-gray-900">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    step.id < currentStep
                      ? 'bg-green-500 text-white'
                      : step.id === currentStep
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-400 text-gray-600'
                  }`}
                >
                  <step.icon className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm text-gray-900">{step.name}</p>
                  <p className="text-xs text-gray-600">{step.description}</p>
                </div>
                {step.id < currentStep && (
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Location & Time Info */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t-2 border-gray-200">
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="h-4 w-4 text-orange-600" />
            <div>
              <p className="text-xs text-gray-600">Pickup Location</p>
              <p className="font-medium text-gray-900">{donation.pickupLocation}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Clock className="h-4 w-4 text-blue-600" />
            <div>
              <p className="text-xs text-gray-600">Created</p>
              <p className="font-medium text-gray-900">{new Date(donation.createdAt).toLocaleString()}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
});

