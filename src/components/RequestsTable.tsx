import { ArrowLeft, Eye, X, AlertCircle } from 'lucide-react';
import { useState } from 'react';

interface RequestsTableProps {
  onBack: () => void;
  language: 'en' | 'ms';
  darkMode: boolean;
}

interface Request {
  id: string;
  title: string;
  officer: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected' | 'retracted';
  submittedDate: string;
  reason?: string;
}

export function RequestsTable({ onBack, language, darkMode }: RequestsTableProps) {
  const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  const requests: Request[] = [
    // Approved requests (12 total)
    {
      id: '1',
      title: 'STEM Workshop',
      officer: 'Dr. Sarah Ahmed',
      date: '2024-12-15',
      status: 'approved',
      submittedDate: '2024-11-20',
    },
    {
      id: '2',
      title: 'Career Guidance Session',
      officer: 'Mr. James Tan',
      date: '2024-12-22',
      status: 'approved',
      submittedDate: '2024-11-22',
    },
    {
      id: '3',
      title: 'Mathematics Excellence Program',
      officer: 'Mrs. Fatimah Zahra',
      date: '2024-12-18',
      status: 'approved',
      submittedDate: '2024-11-21',
    },
    {
      id: '4',
      title: 'Technology Innovation Talk',
      officer: 'Dr. Kumar Rajan',
      date: '2024-12-28',
      status: 'approved',
      submittedDate: '2024-11-23',
    },
    {
      id: '5',
      title: 'Environmental Awareness Campaign',
      officer: 'Mrs. Nora Hassan',
      date: '2025-01-08',
      status: 'approved',
      submittedDate: '2024-11-24',
    },
    {
      id: '6',
      title: 'Science Research Seminar',
      officer: 'Dr. Priya Sharma',
      date: '2025-01-12',
      status: 'approved',
      submittedDate: '2024-11-25',
    },
    {
      id: '7',
      title: 'Sports & Wellness Workshop',
      officer: 'Mr. Rashid Ali',
      date: '2025-01-15',
      status: 'approved',
      submittedDate: '2024-11-26',
    },
    {
      id: '8',
      title: 'Leadership Skills Development',
      officer: 'Dr. Ahmad Ibrahim',
      date: '2025-01-20',
      status: 'approved',
      submittedDate: '2024-11-27',
    },
    {
      id: '9',
      title: 'Digital Literacy for Teachers',
      officer: 'Ms. Lisa Wong',
      date: '2025-01-25',
      status: 'approved',
      submittedDate: '2024-11-28',
    },
    {
      id: '10',
      title: 'Career Pathways Exploration',
      officer: 'Mr. James Tan',
      date: '2025-02-01',
      status: 'approved',
      submittedDate: '2024-11-29',
    },
    {
      id: '11',
      title: 'STEM Education Best Practices',
      officer: 'Dr. Sarah Ahmed',
      date: '2025-02-05',
      status: 'approved',
      submittedDate: '2024-11-30',
    },
    {
      id: '12',
      title: 'Innovation Lab Setup Consultation',
      officer: 'Dr. Kumar Rajan',
      date: '2025-02-10',
      status: 'approved',
      submittedDate: '2024-12-01',
    },
    // Pending requests (5 total)
    {
      id: '13',
      title: 'Digital Literacy Training',
      officer: 'Ms. Lisa Wong',
      date: '2025-01-05',
      status: 'pending',
      submittedDate: '2024-12-02',
    },
    {
      id: '14',
      title: 'Leadership Development Workshop',
      officer: 'Dr. Ahmad Ibrahim',
      date: '2025-01-10',
      status: 'pending',
      submittedDate: '2024-12-03',
    },
    {
      id: '15',
      title: 'Arts & Culture Integration',
      officer: 'Mr. Chen Wei',
      date: '2025-02-15',
      status: 'pending',
      submittedDate: '2024-12-04',
    },
    {
      id: '16',
      title: 'Business & Economics Talk',
      officer: 'Mr. David Ooi',
      date: '2025-02-20',
      status: 'pending',
      submittedDate: '2024-12-04',
    },
    {
      id: '17',
      title: 'Language & Literature Workshop',
      officer: 'Ms. Emily Lim',
      date: '2025-02-25',
      status: 'pending',
      submittedDate: '2024-12-05',
    },
    // Rejected requests (4 total)
    {
      id: '18',
      title: 'Science Fair Judging',
      officer: 'Dr. Sarah Ahmed',
      date: '2024-12-08',
      status: 'rejected',
      submittedDate: '2024-11-18',
      reason: 'Schedule conflict - Already committed to another school event on this date.',
    },
    {
      id: '19',
      title: 'Advanced Mathematics Session',
      officer: 'Mrs. Fatimah Zahra',
      date: '2024-12-12',
      status: 'rejected',
      submittedDate: '2024-11-19',
      reason: 'Insufficient preparation time - Requires at least 4 weeks notice for advanced topics.',
    },
    {
      id: '20',
      title: 'Technology Expo Keynote',
      officer: 'Dr. Kumar Rajan',
      date: '2024-12-20',
      status: 'rejected',
      submittedDate: '2024-11-20',
      reason: 'Officer on medical leave during the requested period.',
    },
    {
      id: '21',
      title: 'Environmental Project Review',
      officer: 'Mrs. Nora Hassan',
      date: '2025-01-03',
      status: 'rejected',
      submittedDate: '2024-11-21',
      reason: 'Venue not suitable - Requires outdoor space with specific facilities that are not available.',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'approved':
        return 'bg-success/10 text-success border-success/20';
      case 'rejected':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'retracted':
        return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  const handleViewDetails = (request: Request) => {
    setSelectedRequest(request);
    setShowDetails(true);
  };

  const handleWithdraw = (requestId: string) => {
    if (confirm('Are you sure you want to withdraw this request?')) {
      alert('Request withdrawn successfully. An email notification has been sent.');
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>
        <h1 className="text-2xl text-foreground mb-2" style={{ fontWeight: 700 }}>Track Request Status</h1>
        <p className="text-muted-foreground">View and manage all your invitation requests</p>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left px-6 py-4 text-sm text-muted-foreground" style={{ fontWeight: 600 }}>Event Title</th>
                <th className="text-left px-6 py-4 text-sm text-muted-foreground" style={{ fontWeight: 600 }}>Officer</th>
                <th className="text-left px-6 py-4 text-sm text-muted-foreground" style={{ fontWeight: 600 }}>Event Date</th>
                <th className="text-left px-6 py-4 text-sm text-muted-foreground" style={{ fontWeight: 600 }}>Submitted</th>
                <th className="text-left px-6 py-4 text-sm text-muted-foreground" style={{ fontWeight: 600 }}>Status</th>
                <th className="text-left px-6 py-4 text-sm text-muted-foreground" style={{ fontWeight: 600 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((request, index) => (
                <tr key={request.id} className={`border-t border-border ${index % 2 === 0 ? 'bg-card' : 'bg-muted/20'}`}>
                  <td className="px-6 py-4 text-foreground">{request.title}</td>
                  <td className="px-6 py-4 text-foreground">{request.officer}</td>
                  <td className="px-6 py-4 text-foreground">{request.date}</td>
                  <td className="px-6 py-4 text-muted-foreground text-sm">{request.submittedDate}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs ${getStatusColor(request.status)}`} style={{ fontWeight: 600 }}>
                      <div className="w-2 h-2 rounded-full bg-current"></div>
                      {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewDetails(request)}
                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4 text-foreground" />
                      </button>
                      {request.status === 'pending' && (
                        <button
                          onClick={() => handleWithdraw(request.id)}
                          className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                          title="Withdraw"
                        >
                          <X className="w-4 h-4 text-destructive" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details Modal */}
      {showDetails && selectedRequest && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-border flex items-center justify-between sticky top-0 bg-card">
              <h2 className="text-xl text-foreground" style={{ fontWeight: 700 }}>Request Details</h2>
              <button
                onClick={() => setShowDetails(false)}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-foreground" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Request ID</div>
                <div className="text-foreground">#{selectedRequest.id}</div>
              </div>

              <div>
                <div className="text-sm text-muted-foreground mb-1">Event Title</div>
                <div className="text-lg text-foreground" style={{ fontWeight: 600 }}>{selectedRequest.title}</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Education Officer</div>
                  <div className="text-foreground">{selectedRequest.officer}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Event Date</div>
                  <div className="text-foreground">{selectedRequest.date}</div>
                </div>
              </div>

              <div>
                <div className="text-sm text-muted-foreground mb-1">Status</div>
                <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-sm ${getStatusColor(selectedRequest.status)}`} style={{ fontWeight: 600 }}>
                  <div className="w-2 h-2 rounded-full bg-current"></div>
                  {selectedRequest.status.charAt(0).toUpperCase() + selectedRequest.status.slice(1)}
                </span>
              </div>

              {selectedRequest.status === 'rejected' && selectedRequest.reason && (
                <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                  <div className="flex gap-3">
                    <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm text-destructive mb-1" style={{ fontWeight: 600 }}>Rejection Reason</div>
                      <div className="text-sm text-foreground">{selectedRequest.reason}</div>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <div className="text-sm text-muted-foreground mb-1">Submitted Date</div>
                <div className="text-foreground">{selectedRequest.submittedDate}</div>
              </div>
            </div>

            <div className="p-6 border-t border-border">
              <button
                onClick={() => setShowDetails(false)}
                className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:opacity-90 transition-opacity"
                style={{ fontWeight: 600 }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}