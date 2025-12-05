import { ArrowLeft, CheckCircle, XCircle, Calendar, Clock, Users, MapPin, FileText } from 'lucide-react';
import { useState } from 'react';

interface PendingRequestsProps {
  onBack: () => void;
}

interface Request {
  id: string;
  school: string;
  title: string;
  date: string;
  time: string;
  duration: string;
  type: 'individual' | 'group';
  participants?: number;
  location: string;
  description: string;
  submittedDate: string;
}

export function PendingRequests({ onBack }: PendingRequestsProps) {
  const [requests, setRequests] = useState<Request[]>([
    {
      id: '1',
      school: 'SMK Taman Desa',
      title: 'Digital Literacy Training',
      date: '2025-01-05',
      time: '09:00',
      duration: '2',
      type: 'group',
      participants: 30,
      location: 'Computer Lab',
      description: 'Introduction to digital tools and online safety for Year 5 students.',
      submittedDate: '2024-11-25',
    },
    {
      id: '2',
      school: 'SMK Bukit Jalil',
      title: 'Leadership Development Workshop',
      date: '2025-01-10',
      time: '14:00',
      duration: '3',
      type: 'group',
      participants: 25,
      location: 'School Hall',
      description: 'Interactive workshop on leadership skills and team building for prefects.',
      submittedDate: '2024-11-26',
    },
    {
      id: '3',
      school: 'SMK Sri Petaling',
      title: 'STEM Career Guidance',
      date: '2025-01-12',
      time: '10:00',
      duration: '1.5',
      type: 'individual',
      location: 'Counseling Room',
      description: 'One-on-one session for students interested in STEM careers.',
      submittedDate: '2024-11-27',
    },
    {
      id: '4',
      school: 'SMK Taman Megah',
      title: 'Science Fair Mentorship',
      date: '2025-01-15',
      time: '13:00',
      duration: '2',
      type: 'group',
      participants: 15,
      location: 'Science Lab',
      description: 'Mentoring students preparing for the regional science fair competition.',
      submittedDate: '2024-11-28',
    },
  ]);

  const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  const handleApprove = (request: Request) => {
    if (confirm(`Approve visit to ${request.school} on ${request.date}?`)) {
      setRequests(requests.filter(r => r.id !== request.id));
      setSelectedRequest(null);
      alert('Request approved! The visit has been added to your calendar and an email confirmation has been sent to the school.');
    }
  };

  const handleReject = () => {
    if (!rejectReason.trim()) {
      alert('Please provide a reason for rejection.');
      return;
    }

    setRequests(requests.filter(r => r.id !== selectedRequest?.id));
    setShowRejectModal(false);
    setSelectedRequest(null);
    setRejectReason('');
    alert('Request rejected. An email with your reason has been sent to the school administrator.');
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
        <h1 className="text-2xl text-foreground mb-2" style={{ fontWeight: 700 }}>Pending Requests</h1>
        <p className="text-muted-foreground">Review and respond to school visit invitations</p>
      </div>

      {/* Requests List */}
      <div className="space-y-4">
        {requests.length > 0 ? (
          requests.map((request) => (
            <div key={request.id} className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg text-foreground mb-1" style={{ fontWeight: 600 }}>{request.title}</h3>
                    <p className="text-sm text-muted-foreground">{request.school}</p>
                  </div>
                  <span className="text-xs bg-warning/10 text-warning px-3 py-1 rounded-full border border-warning/20">
                    Pending
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-foreground">{request.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-foreground">{request.time} ({request.duration}h)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span className="text-foreground capitalize">
                      {request.type} {request.participants && `(${request.participants})`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span className="text-foreground">{request.location}</span>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-4 mb-4">
                  <div className="flex items-start gap-2 mb-2">
                    <FileText className="w-4 h-4 text-muted-foreground mt-0.5" />
                    <div className="text-sm text-muted-foreground">Description</div>
                  </div>
                  <p className="text-sm text-foreground">{request.description}</p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-xs text-muted-foreground">
                    Submitted: {request.submittedDate}
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setSelectedRequest(request);
                        setShowRejectModal(true);
                      }}
                      className="flex items-center gap-2 px-4 py-2 bg-destructive/10 text-destructive rounded-lg hover:bg-destructive/20 transition-colors"
                      style={{ fontWeight: 600 }}
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </button>
                    <button
                      onClick={() => handleApprove(request)}
                      className="flex items-center gap-2 px-4 py-2 bg-success text-success-foreground rounded-lg hover:opacity-90 transition-opacity"
                      style={{ fontWeight: 600 }}
                    >
                      <CheckCircle className="w-4 h-4" />
                      Approve
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-card border border-border rounded-xl p-12 text-center">
            <CheckCircle className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
            <p className="text-muted-foreground">No pending requests</p>
            <p className="text-sm text-muted-foreground mt-1">New invitations will appear here</p>
          </div>
        )}
      </div>

      {/* Reject Modal */}
      {showRejectModal && selectedRequest && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-xl max-w-md w-full">
            <div className="p-6 border-b border-border">
              <h2 className="text-xl text-foreground" style={{ fontWeight: 700 }}>Reject Request</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Please provide a reason for rejecting this request
              </p>
            </div>

            <div className="p-6">
              <div className="mb-4">
                <div className="text-sm text-foreground mb-2">{selectedRequest.title}</div>
                <div className="text-sm text-muted-foreground">{selectedRequest.school}</div>
              </div>

              <div>
                <label className="block text-sm text-foreground mb-2">Rejection Reason *</label>
                <textarea
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="e.g., Schedule conflict, Already committed to another event..."
                  rows={4}
                  className="w-full px-4 py-3 bg-input-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-destructive resize-none"
                />
              </div>
            </div>

            <div className="p-6 border-t border-border flex gap-3">
              <button
                onClick={() => {
                  setShowRejectModal(false);
                  setRejectReason('');
                  setSelectedRequest(null);
                }}
                className="flex-1 px-6 py-3 border border-border rounded-lg text-foreground hover:bg-muted transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleReject}
                className="flex-1 bg-destructive text-destructive-foreground py-3 rounded-lg hover:opacity-90 transition-opacity"
                style={{ fontWeight: 600 }}
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
