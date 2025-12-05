import { ArrowLeft, Calendar, Users, User, Clock, MapPin, FileText, Search, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface CreateInvitationProps {
  onBack: () => void;
  language: 'en' | 'ms';
  darkMode: boolean;
}

export function CreateInvitation({ onBack, language, darkMode }: CreateInvitationProps) {
  const [step, setStep] = useState(1);
  const [invitationType, setInvitationType] = useState<'individual' | 'group' | ''>('');
  const [eventTitle, setEventTitle] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('');
  const [eventDuration, setEventDuration] = useState('');
  const [eventLocation, setEventLocation] = useState('');
  const [eventDescription, setEventDescription] = useState('');
  const [selectedOfficer, setSelectedOfficer] = useState('');
  const [selectedOfficers, setSelectedOfficers] = useState<string[]>([]);
  const [participantCount, setParticipantCount] = useState('');

  const officers = [
    { id: '1', name: 'Dr. Sarah Ahmed', specialization: 'STEM Education', availability: 'Available', department: 'Science & Technology' },
    { id: '2', name: 'Mr. James Tan', specialization: 'Career Guidance', availability: 'Available', department: 'Student Affairs' },
    { id: '3', name: 'Ms. Lisa Wong', specialization: 'Digital Literacy', availability: 'Busy', department: 'IT & Innovation' },
    { id: '4', name: 'Dr. Ahmad Ibrahim', specialization: 'Leadership Development', availability: 'Available', department: 'Leadership Studies' },
    { id: '5', name: 'Mrs. Fatimah Zahra', specialization: 'Mathematics Education', availability: 'Available', department: 'Mathematics' },
    { id: '6', name: 'Mr. Chen Wei', specialization: 'Arts & Culture', availability: 'Unavailable', department: 'Arts Department' },
    { id: '7', name: 'Dr. Priya Sharma', specialization: 'Science Research', availability: 'Available', department: 'Research & Development' },
    { id: '8', name: 'Mr. Rashid Ali', specialization: 'Sports & Wellness', availability: 'Available', department: 'Physical Education' },
    { id: '9', name: 'Ms. Emily Lim', specialization: 'Language & Literature', availability: 'Busy', department: 'Languages' },
    { id: '10', name: 'Dr. Kumar Rajan', specialization: 'Technology Innovation', availability: 'Available', department: 'Innovation Lab' },
    { id: '11', name: 'Mrs. Nora Hassan', specialization: 'Environmental Studies', availability: 'Available', department: 'Environmental Science' },
    { id: '12', name: 'Mr. David Ooi', specialization: 'Business & Economics', availability: 'Unavailable', department: 'Business Studies' },
  ];

  const toggleOfficerSelection = (officerId: string) => {
    if (invitationType === 'group') {
      // For group invitations, allow multiple selections
      setSelectedOfficers(prev => 
        prev.includes(officerId) 
          ? prev.filter(id => id !== officerId)
          : [...prev, officerId]
      );
    } else {
      // For individual invitations, single selection
      setSelectedOfficer(officerId);
    }
  };

  const handleSubmit = () => {
    // Show success message
    alert('Invitation request submitted successfully! An email confirmation has been sent to your inbox.');
    onBack();
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>
        <h1 className="text-2xl text-foreground mb-2" style={{ fontWeight: 700 }}>Create New Invitation</h1>
        <p className="text-muted-foreground">Request an education officer visit in {step} simple steps</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-between mb-8">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="flex items-center flex-1">
            <div className={`flex items-center gap-3 flex-1 ${s < 4 ? 'mr-4' : ''}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                step >= s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              }`} style={{ fontWeight: 600 }}>
                {s}
              </div>
              <div className="hidden md:block">
                <div className={`text-sm ${step >= s ? 'text-foreground' : 'text-muted-foreground'}`} style={{ fontWeight: 600 }}>
                  {s === 1 && 'Type'}
                  {s === 2 && 'Details'}
                  {s === 3 && 'Officer'}
                  {s === 4 && 'Review'}
                </div>
              </div>
            </div>
            {s < 4 && (
              <div className={`h-0.5 flex-1 ${step > s ? 'bg-primary' : 'bg-border'}`}></div>
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className="bg-card border border-border rounded-xl p-8">
        {/* Step 1: Select Invitation Type */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-xl text-foreground" style={{ fontWeight: 600 }}>Select Invitation Type</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={() => setInvitationType('individual')}
                className={`p-6 rounded-xl border-2 transition-all text-left ${
                  invitationType === 'individual'
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg text-foreground mb-2" style={{ fontWeight: 600 }}>Individual Session</h3>
                <p className="text-sm text-muted-foreground">
                  One-on-one or small group session with an education officer
                </p>
              </button>

              <button
                onClick={() => setInvitationType('group')}
                className={`p-6 rounded-xl border-2 transition-all text-left ${
                  invitationType === 'group'
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg text-foreground mb-2" style={{ fontWeight: 600 }}>Group Event</h3>
                <p className="text-sm text-muted-foreground">
                  Workshop, seminar, or presentation for larger groups
                </p>
              </button>
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!invitationType}
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ fontWeight: 600 }}
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 2: Event Details */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-xl text-foreground" style={{ fontWeight: 600 }}>Event Details</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-foreground mb-2">Event Title</label>
                <input
                  type="text"
                  value={eventTitle}
                  onChange={(e) => setEventTitle(e.target.value)}
                  placeholder="e.g., STEM Workshop for Year 5 Students"
                  className="w-full px-4 py-3 bg-input-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-foreground mb-2">Event Date</label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-4 py-3 bg-input-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm text-foreground mb-2">Start Time</label>
                  <input
                    type="time"
                    value={eventTime}
                    onChange={(e) => setEventTime(e.target.value)}
                    className="w-full px-4 py-3 bg-input-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-foreground mb-2">Duration (hours)</label>
                  <input
                    type="number"
                    value={eventDuration}
                    onChange={(e) => setEventDuration(e.target.value)}
                    placeholder="e.g., 2"
                    className="w-full px-4 py-3 bg-input-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {invitationType === 'group' && (
                  <div>
                    <label className="block text-sm text-foreground mb-2">Expected Participants</label>
                    <input
                      type="number"
                      value={participantCount}
                      onChange={(e) => setParticipantCount(e.target.value)}
                      placeholder="e.g., 30"
                      className="w-full px-4 py-3 bg-input-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm text-foreground mb-2">Location</label>
                <input
                  type="text"
                  value={eventLocation}
                  onChange={(e) => setEventLocation(e.target.value)}
                  placeholder="e.g., School Hall, Room 201"
                  className="w-full px-4 py-3 bg-input-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm text-foreground mb-2">Event Description</label>
                <textarea
                  value={eventDescription}
                  onChange={(e) => setEventDescription(e.target.value)}
                  placeholder="Describe the purpose and objectives of this event..."
                  rows={4}
                  className="w-full px-4 py-3 bg-input-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="px-6 py-3 border border-border rounded-lg text-foreground hover:bg-muted transition-colors"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={!eventTitle || !eventDate || !eventTime}
                className="flex-1 bg-primary text-primary-foreground py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ fontWeight: 600 }}
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Select Officer */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl text-foreground mb-2" style={{ fontWeight: 600 }}>
                Select Education Officer{invitationType === 'group' ? 's' : ''}
              </h2>
              {invitationType === 'group' && (
                <p className="text-sm text-muted-foreground">
                  You can select multiple officers for this group event
                </p>
              )}
            </div>
            
            {invitationType === 'group' && selectedOfficers.length > 0 && (
              <div className="bg-primary/10 border border-primary/30 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-4 h-4 text-primary" />
                  <span className="text-sm text-primary" style={{ fontWeight: 600 }}>
                    {selectedOfficers.length} Officer{selectedOfficers.length > 1 ? 's' : ''} Selected
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedOfficers.map(id => {
                    const officer = officers.find(o => o.id === id);
                    return (
                      <div key={id} className="bg-primary/20 text-primary px-3 py-1 rounded-lg text-xs flex items-center gap-2">
                        {officer?.name}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by name or specialization..."
                className="w-full pl-11 pr-4 py-3 bg-input-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
              {officers.map((officer) => {
                const isSelected = invitationType === 'group' 
                  ? selectedOfficers.includes(officer.id) 
                  : selectedOfficer === officer.id;
                const isDisabled = officer.availability === 'Busy' || officer.availability === 'Unavailable';
                
                return (
                  <button
                    key={officer.id}
                    onClick={() => toggleOfficerSelection(officer.id)}
                    className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                      isSelected
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    } ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                    disabled={isDisabled}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-sm text-foreground" style={{ fontWeight: 600 }}>{officer.name}</h3>
                          {invitationType === 'group' && isSelected && (
                            <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                              <CheckCircle className="w-3 h-3 text-white" />
                            </div>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">{officer.specialization}</p>
                        <p className="text-xs text-muted-foreground/70 mb-2">{officer.department}</p>
                        <div className={`inline-flex items-center gap-2 text-xs ${
                          officer.availability === 'Available' ? 'text-success' : 'text-muted-foreground'
                        }`}>
                          <div className={`w-2 h-2 rounded-full ${
                            officer.availability === 'Available' ? 'bg-success animate-pulse' : 'bg-muted-foreground'
                          }`}></div>
                          {officer.availability}
                        </div>
                      </div>
                      {invitationType !== 'group' && isSelected && (
                        <CheckCircle className="w-5 h-5 text-primary" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(2)}
                className="px-6 py-3 border border-border rounded-lg text-foreground hover:bg-muted transition-colors"
              >
                Back
              </button>
              <button
                onClick={() => setStep(4)}
                disabled={invitationType === 'group' ? selectedOfficers.length === 0 : !selectedOfficer}
                className="flex-1 bg-primary text-primary-foreground py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ fontWeight: 600 }}
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Review & Submit */}
        {step === 4 && (
          <div className="space-y-6">
            <h2 className="text-xl text-foreground" style={{ fontWeight: 600 }}>Review & Submit</h2>
            
            <div className="space-y-4">
              <div className="bg-muted/50 rounded-lg p-4">
                <div className="text-xs text-muted-foreground mb-1">Invitation Type</div>
                <div className="text-sm text-foreground capitalize">{invitationType} Session</div>
              </div>

              <div className="bg-muted/50 rounded-lg p-4">
                <div className="text-xs text-muted-foreground mb-1">Event Title</div>
                <div className="text-sm text-foreground">{eventTitle}</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="text-xs text-muted-foreground mb-1">Date</div>
                  <div className="text-sm text-foreground">{eventDate}</div>
                </div>
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="text-xs text-muted-foreground mb-1">Time</div>
                  <div className="text-sm text-foreground">{eventTime}</div>
                </div>
              </div>

              <div className="bg-muted/50 rounded-lg p-4">
                <div className="text-xs text-muted-foreground mb-1">Education Officer</div>
                <div className="text-sm text-foreground">
                  {invitationType === 'group' ? selectedOfficers.map(id => officers.find(o => o.id === id)?.name).join(', ') : officers.find(o => o.id === selectedOfficer)?.name}
                </div>
              </div>

              <div className="bg-accent/50 border border-border rounded-lg p-4">
                <div className="flex gap-3">
                  <FileText className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm text-foreground mb-1" style={{ fontWeight: 600 }}>Email Confirmation</h4>
                    <p className="text-sm text-muted-foreground">
                      Once submitted, you and the selected officer will receive an email notification. 
                      You can track the status in your dashboard.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(3)}
                className="px-6 py-3 border border-border rounded-lg text-foreground hover:bg-muted transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 bg-primary text-primary-foreground py-3 rounded-lg hover:opacity-90 transition-opacity"
                style={{ fontWeight: 600 }}
              >
                Submit Invitation Request
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}