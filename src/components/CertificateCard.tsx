import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Award, Download, Share2, Calendar } from 'lucide-react';
import { Donation } from '../services/api';

interface CertificateCardProps {
  donation: Donation;
  donorName: string;
}

export const CertificateCard: React.FC<CertificateCardProps> = React.memo(({ donation, donorName }) => {
  const handleDownload = () => {
    window.print();
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: 'AnnSetu Certificate',
        text: `I donated ${donation.quantity} of ${donation.foodType} through AnnSetu!`,
      });
    }
  };

  return (
    <Card className="overflow-hidden border-2 border-gray-200 shadow-2xl hover:shadow-blue-500/30 hover:-translate-y-2 transition-all bg-gradient-to-br from-white via-gray-50 to-gray-100">
      <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <Award className="h-8 w-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Certificate of Contribution</h3>
              <p className="text-sm opacity-90">AnnSetu Food Redistribution</p>
            </div>
          </div>
          <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
            #{donation.id.slice(0, 8)}
          </Badge>
        </div>
      </div>

      <CardContent className="p-6 space-y-4 bg-gradient-to-br from-white via-gray-50 to-gray-100">
        <div className="text-center py-4 border-b-2 border-gray-200">
          <p className="text-sm text-gray-600 mb-2">This certifies that</p>
          <h4 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">{donorName}</h4>
          <p className="text-sm text-gray-700">
            has generously contributed to fighting food waste and hunger
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 py-4">
          <div className="text-center p-3 bg-gradient-to-br from-white via-gray-50 to-gray-100 rounded-lg border-2 border-gray-200 shadow-md">
            <p className="text-xs text-gray-600 mb-1">Food Type</p>
            <p className="font-semibold text-gray-900">{donation.foodType}</p>
          </div>
          <div className="text-center p-3 bg-gradient-to-br from-white via-gray-50 to-gray-100 rounded-lg border-2 border-gray-200 shadow-md">
            <p className="text-xs text-gray-600 mb-1">Quantity</p>
            <p className="font-semibold text-gray-900">{donation.quantity}</p>
          </div>
          <div className="text-center p-3 bg-gradient-to-br from-white via-gray-50 to-gray-100 rounded-lg border-2 border-gray-200 shadow-md">
            <p className="text-xs text-gray-600 mb-1">Status</p>
            <Badge variant={donation.status === 'delivered' ? 'default' : 'secondary'} className="bg-green-100 text-green-900 border-green-300 border font-medium">
              {donation.status}
            </Badge>
          </div>
          <div className="text-center p-3 bg-gradient-to-br from-white via-gray-50 to-gray-100 rounded-lg border-2 border-gray-200 shadow-md">
            <Calendar className="h-4 w-4 mx-auto mb-1 text-orange-600" />
            <p className="text-xs font-medium text-gray-900">{new Date(donation.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button onClick={handleDownload} className="flex-1" variant="default">
            <Download className="h-4 w-4 mr-2" />
            Download PDF
          </Button>
          <Button onClick={handleShare} className="flex-1" variant="outline">
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
        </div>

        <p className="text-xs text-center text-gray-700 pt-2">
          Together, we're making a difference in our community
        </p>
      </CardContent>
    </Card>
  );
});

