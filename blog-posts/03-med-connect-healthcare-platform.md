# Med-Connect Healthcare Platform: Building a Secure Patient Management System

## Introduction

Healthcare software presents unique challenges: security, privacy, complex workflows, and multiple user roles. For my Med-Connect project, I built a comprehensive healthcare platform that connects patients, doctors, and pharmacies in one system.

This article walks through the architecture, security considerations, key features, and lessons learned from building software in the healthcare domain.

## Project Overview

**Problem Statement**: 
Healthcare in many regions faces coordination challenges. Patients visit multiple facilities, prescriptions get lost, appointment systems are manual, and medical history isn't easily accessible.

**Solution**: 
A digital platform that:
- Manages patient records securely
- Facilitates doctor-patient appointments
- Enables digital prescriptions
- Connects pharmacies for prescription fulfillment
- Maintains comprehensive medical history

**Tech Stack**:
- Next.js (Full-stack Framework)
- Node.js (Backend Runtime)
- PostgreSQL (Database)
- PostGIS (Geospatial Extension)
- TypeScript (Type Safety)
- Prisma (ORM)
- NextAuth (Authentication)

## System Architecture

### User Roles

The system has three primary user types:

```typescript
// User Roles
enum UserRole {
  PATIENT = 'patient',
  DOCTOR = 'doctor',
  PHARMACIST = 'pharmacist',
  ADMIN = 'admin'
}
```

Each role has specific permissions and interfaces:

**Patients Can**:
- Book appointments
- View medical history
- Access prescriptions
- Update personal information
- Message doctors

**Doctors Can**:
- View patient records
- Write prescriptions
- Manage appointments
- Update diagnosis
- Access medical history

**Pharmacists Can**:
- View prescriptions
- Dispense medications
- Update prescription status
- Manage inventory
- Contact doctors for clarifications

### Database Design

```prisma
// Prisma Schema

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String
  role      UserRole
  status    UserStatus @default(ACTIVE)
  createdAt DateTime @default(now())
  
  patient    Patient?
  doctor     Doctor?
  pharmacist Pharmacist?
}

enum UserRole {
  PATIENT
  DOCTOR
  PHARMACIST
  ADMIN
}

enum UserStatus {
  ACTIVE
  INACTIVE
  SUSPENDED
}

model Patient {
  id              String    @id @default(cuid())
  userId          String    @unique
  user            User      @relation(fields: [userId], references: [id])
  fullName        String
  dateOfBirth     DateTime
  gender          Gender
  phone           String
  address         String
  emergencyContact String
  bloodType       String?
  allergies       String?
  
  appointments    Appointment[]
  medicalRecords  MedicalRecord[]
  prescriptions   Prescription[]
}

model Doctor {
  id               String    @id @default(cuid())
  userId           String    @unique
  user             User      @relation(fields: [userId], references: [id])
  fullName         String
  specialization   String
  licenseNumber    String    @unique
  phone            String
  consultationFee  Decimal
  availableDays    Json
  
  appointments     Appointment[]
  medicalRecords   MedicalRecord[]
  prescriptions    Prescription[]
}

model Appointment {
  id              String            @id @default(cuid())
  patientId       String
  patient         Patient           @relation(fields: [patientId], references: [id])
  doctorId        String
  doctor          Doctor            @relation(fields: [doctorId], references: [id])
  appointmentDate DateTime
  reason          String
  status          AppointmentStatus @default(SCHEDULED)
  notes           String?
  createdAt       DateTime          @default(now())
  
  medicalRecord   MedicalRecord?
  
  @@unique([doctorId, appointmentDate, status])
}

enum AppointmentStatus {
  SCHEDULED
  COMPLETED
  CANCELLED
  NO_SHOW
}

model MedicalRecord {
  id              String       @id @default(cuid())
  patientId       String
  patient         Patient      @relation(fields: [patientId], references: [id])
  doctorId        String
  doctor          Doctor       @relation(fields: [doctorId], references: [id])
  appointmentId   String       @unique
  appointment     Appointment  @relation(fields: [appointmentId], references: [id])
  diagnosis       String
  symptoms        String
  treatment       String
  notes           String?
  vitalSigns      Json?
  recordDate      DateTime     @default(now())
  
  prescription    Prescription?
}

model Prescription {
  id                String              @id @default(cuid())
  medicalRecordId   String              @unique
  medicalRecord     MedicalRecord       @relation(fields: [medicalRecordId], references: [id])
  patientId         String
  patient           Patient             @relation(fields: [patientId], references: [id])
  doctorId          String
  doctor            Doctor              @relation(fields: [doctorId], references: [id])
  prescriptionNumber String            @unique
  medications       Json
  instructions      String?
  status            PrescriptionStatus  @default(PENDING)
  issuedDate        DateTime            @default(now())
  expiryDate        DateTime
  dispensedBy       String?
  dispensedAt       DateTime?
  signature         String
}

enum PrescriptionStatus {
  PENDING
  DISPENSED
  CANCELLED
}
```

## Key Features Implemented

### 1. Role-Based Access Control (RBAC)

```typescript
// middleware/auth.ts
import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function withAuth(
  req: NextRequest,
  allowedRoles: string[]
) {
  const session = await getServerSession(authOptions)

  if (!session || !session.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  if (!allowedRoles.includes(session.user.role)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  return null
}

// Usage in API route
export async function GET(request: NextRequest) {
  const authError = await withAuth(request, ['doctor', 'admin'])
  if (authError) return authError

  // Your logic here
}
```

### 2. Appointment Booking System

```typescript
// app/api/appointments/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { z } from 'zod'

const bookingSchema = z.object({
  doctorId: z.string(),
  appointmentDate: z.string().datetime(),
  reason: z.string().max(500)
})

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validated = bookingSchema.parse(body)

    // Check doctor availability
    const doctor = await prisma.doctor.findUnique({
      where: { id: validated.doctorId }
    })

    if (!doctor) {
      return NextResponse.json({ error: 'Doctor not found' }, { status: 404 })
    }

    const appointmentDate = new Date(validated.appointmentDate)
    const dayOfWeek = appointmentDate.toLocaleDateString('en-US', { weekday: 'lowercase' })
    
    const availableDays = doctor.availableDays as string[]
    if (!availableDays.includes(dayOfWeek)) {
      return NextResponse.json(
        { error: 'Doctor not available on this day' },
        { status: 400 }
      )
    }

    // Check for conflicts
    const conflict = await prisma.appointment.findFirst({
      where: {
        doctorId: validated.doctorId,
        appointmentDate: appointmentDate,
        status: { not: 'CANCELLED' }
      }
    })

    if (conflict) {
      return NextResponse.json(
        { error: 'Time slot already booked' },
        { status: 400 }
      )
    }

    // Create appointment
    const appointment = await prisma.appointment.create({
      data: {
        patientId: session.user.patientId,
        doctorId: validated.doctorId,
        appointmentDate: appointmentDate,
        reason: validated.reason,
        status: 'SCHEDULED'
      },
      include: {
        doctor: true,
        patient: true
      }
    })

    // Send notification (implement your notification service)
    // await sendAppointmentConfirmation(appointment)

    return NextResponse.json(appointment, { status: 201 })
  } catch (error) {
    console.error('Appointment booking error:', error)
    return NextResponse.json(
      { error: 'Failed to book appointment' },
      { status: 500 }
    )
  }
}
```

### 3. Digital Prescription System

```php
// PrescriptionController.php
class PrescriptionController extends Controller
{
    public function create(Request $request, $medicalRecordId)
    {
        // Only doctors can create prescriptions
        if (auth()->user()->role !== 'doctor') {
            abort(403);
        }

        $validated = $request->validate([
            'medications' => 'required|array|min:1',
            'medications.*.name' => 'required|string',
            'medications.*.dosage' => 'required|string',
            'medications.*.frequency' => 'required|string',
            'medications.*.duration' => 'required|string',
            'medications.*.quantity' => 'required|integer|min:1',
            'instructions' => 'nullable|string',
            'expiry_days' => 'required|integer|min:1|max:365'
        ]);

        $medicalRecord = MedicalRecord::findOrFail($medicalRecordId);

        // Generate unique prescription number
        $prescriptionNumber = $this->generatePrescriptionNumber();

        $prescription = Prescription::create([
            'medical_record_id' => $medicalRecord->id,
            'patient_id' => $medicalRecord->patient_id,
            'doctor_id' => auth()->user()->doctor->id,
            'prescription_number' => $prescriptionNumber,
            'medications' => json_encode($validated['medications']),
            'instructions' => $validated['instructions'],
            'status' => 'pending',
            'issued_date' => now(),
            'expiry_date' => now()->addDays($validated['expiry_days'])
        ]);

        // Log activity
        activity()
            ->performedOn($prescription)
            ->causedBy(auth()->user())
            ->log('Prescription created');

        return response()->json([
            'success' => true,
            'prescription' => $prescription,
            'message' => 'Prescription created successfully'
        ]);
    }

    private function generatePrescriptionNumber(): string
    {
        $date = now()->format('Ymd');
        $random = strtoupper(Str::random(6));
        return "RX-{$date}-{$random}";
    }

    public function dispense(Request $request, $prescriptionId)
    {
        // Only pharmacists can dispense
        if (auth()->user()->role !== 'pharmacist') {
            abort(403);
        }

        $prescription = Prescription::findOrFail($prescriptionId);

        // Check if expired
        if ($prescription->expiry_date < now()) {
            return response()->json([
                'success' => false,
                'message' => 'Prescription has expired'
            ], 400);
        }

        // Check if already dispensed
        if ($prescription->status === 'dispensed') {
            return response()->json([
                'success' => false,
                'message' => 'Prescription already dispensed'
            ], 400);
        }

        $prescription->update([
            'status' => 'dispensed',
            'dispensed_by' => auth()->user()->id,
            'dispensed_at' => now()
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Prescription dispensed successfully'
        ]);
    }
}
```

### 4. Medical Records Management

```php
// MedicalRecordController.php
class MedicalRecordController extends Controller
{
    public function store(Request $request, $appointmentId)
    {
        $validated = $request->validate([
            'diagnosis' => 'required|string',
            'symptoms' => 'required|string',
            'treatment' => 'required|string',
            'notes' => 'nullable|string',
            'vital_signs' => 'nullable|array',
            'vital_signs.blood_pressure' => 'nullable|string',
            'vital_signs.temperature' => 'nullable|numeric',
            'vital_signs.pulse' => 'nullable|integer',
            'vital_signs.weight' => 'nullable|numeric'
        ]);

        $appointment = Appointment::findOrFail($appointmentId);

        // Verify doctor owns this appointment
        if ($appointment->doctor_id !== auth()->user()->doctor->id) {
            abort(403, 'Unauthorized');
        }

        $record = MedicalRecord::create([
            'patient_id' => $appointment->patient_id,
            'doctor_id' => $appointment->doctor_id,
            'appointment_id' => $appointment->id,
            'diagnosis' => $validated['diagnosis'],
            'symptoms' => $validated['symptoms'],
            'treatment' => $validated['treatment'],
            'notes' => $validated['notes'] ?? null,
            'vital_signs' => json_encode($validated['vital_signs'] ?? [])
        ]);

        // Update appointment status
        $appointment->update(['status' => 'completed']);

        return redirect()->route('doctor.appointments')
            ->with('success', 'Medical record created successfully');
    }

    public function patientHistory($patientId)
    {
        // Check authorization
        $user = auth()->user();
        
        if ($user->role === 'patient' && $user->patient->id != $patientId) {
            abort(403, 'Unauthorized');
        }

        $records = MedicalRecord::with(['doctor', 'appointment'])
            ->where('patient_id', $patientId)
            ->orderBy('record_date', 'desc')
            ->paginate(10);

        return view('medical-records.history', compact('records'));
    }
}
```

## Security Considerations

### 1. HIPAA-Style Privacy Protection

```php
// Audit Log System
class AuditLog extends Model
{
    protected $fillable = [
        'user_id',
        'action',
        'auditable_type',
        'auditable_id',
        'old_values',
        'new_values',
        'ip_address',
        'user_agent'
    ];
}

// Middleware: AuditTrail.php
class AuditTrail
{
    public function handle($request, Closure $next)
    {
        $response = $next($request);

        // Log access to sensitive data
        if ($request->route() && $this->isSensitiveRoute($request->route()->getName())) {
            AuditLog::create([
                'user_id' => auth()->id(),
                'action' => $request->method() . ' ' . $request->path(),
                'ip_address' => $request->ip(),
                'user_agent' => $request->userAgent()
            ]);
        }

        return $response;
    }

    private function isSensitiveRoute($routeName): bool
    {
        return Str::contains($routeName, ['patient', 'medical-record', 'prescription']);
    }
}
```

### 2. Data Encryption

```php
// Encrypt sensitive patient data
class Patient extends Model
{
    protected $casts = [
        'date_of_birth' => 'encrypted:date',
        'phone' => 'encrypted',
        'address' => 'encrypted',
        'emergency_contact' => 'encrypted',
        'allergies' => 'encrypted'
    ];
}
```

### 3. Access Control

```php
// Policy: MedicalRecordPolicy.php
class MedicalRecordPolicy
{
    public function view(User $user, MedicalRecord $record): bool
    {
        // Doctors can view their own records
        if ($user->role === 'doctor' && $record->doctor_id === $user->doctor->id) {
            return true;
        }

        // Patients can view their own records
        if ($user->role === 'patient' && $record->patient_id === $user->patient->id) {
            return true;
        }

        // Admins can view all
        if ($user->role === 'admin') {
            return true;
        }

        return false;
    }

    public function create(User $user): bool
    {
        return $user->role === 'doctor';
    }

    public function update(User $user, MedicalRecord $record): bool
    {
        // Only the creating doctor can update within 24 hours
        if ($user->role === 'doctor' && $record->doctor_id === $user->doctor->id) {
            return $record->created_at->diffInHours(now()) < 24;
        }

        return false;
    }
}
```

## Challenges Faced

### Challenge 1: Complex Relationships

**Problem**: Managing relationships between patients, doctors, appointments, records, and prescriptions.

**Solution**: 
- Clear database design with proper foreign keys
- Used Laravel's Eloquent relationships
- Created service classes for complex operations

```php
// Models with relationships
class Patient extends Model
{
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function appointments()
    {
        return $this->hasMany(Appointment::class);
    }

    public function medicalRecords()
    {
        return $this->hasMany(MedicalRecord::class);
    }

    public function prescriptions()
    {
        return $this->hasMany(Prescription::class);
    }
}
```

### Challenge 2: Appointment Scheduling

**Problem**: Preventing double bookings and managing doctor availability.

**Solution**: Database constraints and validation logic

```php
// Database migration
Schema::create('appointments', function (Blueprint $table) {
    $table->id();
    $table->foreignId('patient_id')->constrained();
    $table->foreignId('doctor_id')->constrained();
    $table->dateTime('appointment_date');
    // ... other fields
    
    // Unique constraint to prevent double booking
    $table->unique(['doctor_id', 'appointment_date', 'status']);
});
```

### Challenge 3: Prescription Validation

**Problem**: Ensuring prescriptions are legitimate and not tampered with.

**Solution**: Digital signatures and unique identifiers

```php
public function signPrescription(Prescription $prescription): string
{
    $data = $prescription->id . 
            $prescription->prescription_number . 
            $prescription->doctor_id . 
            $prescription->issued_date;
    
    return hash_hmac('sha256', $data, config('app.prescription_key'));
}

public function verifyPrescription(Prescription $prescription, string $signature): bool
{
    return hash_equals($this->signPrescription($prescription), $signature);
}
```

## Results

**System Capabilities**:
- ✅ Multi-role access (Patient, Doctor, Pharmacist, Admin)
- ✅ Secure authentication and authorization
- ✅ Appointment booking and management
- ✅ Digital medical records
- ✅ Electronic prescriptions
- ✅ Comprehensive audit logging
- ✅ Data encryption for sensitive information
- ✅ Search and filter functionality

**Code Statistics**:
- 8,000+ lines of PHP
- 20+ database tables
- 50+ routes
- 15+ controllers
- Full CRUD for all entities

## Key Takeaways

### 1. Security First
Healthcare data is sensitive. Building security from the ground up, not as an afterthought, is crucial.

### 2. Clear Role Separation
Different user types need different interfaces and permissions. RBAC made this manageable.

### 3. Audit Everything
Logging access to sensitive data provides accountability and helps with compliance.

### 4. Data Validation
Healthcare data must be accurate. Strict validation prevents errors that could affect patient care.

### 5. User Experience Matters
Medical professionals are busy. The interface needed to be intuitive and efficient.

## What This Project Demonstrates

**Technical Skills**:
- Complex database design
- Role-based access control
- Security best practices
- Data encryption
- API development
- Next.js full-stack expertise
- TypeScript proficiency
- PostgreSQL & Prisma ORM

**Domain Knowledge**:
- Healthcare workflows
- Privacy regulations (HIPAA concepts)
- Multi-user systems
- Audit and compliance

**Professional Skills**:
- Requirements analysis
- System architecture
- Problem-solving
- Documentation

## Future Enhancements

- [ ] Telemedicine (video consultations)
- [ ] Lab test integration
- [ ] Insurance claim processing
- [ ] Mobile app (React Native)
- [ ] AI-powered diagnosis assistance
- [ ] Appointment reminders (SMS/Email)
- [ ] Patient portal for test results
- [ ] Integration with pharmacy systems

## Conclusion

Building Med-Connect taught me that healthcare software requires careful consideration of security, privacy, and user needs. The complexity of managing multiple user roles, sensitive data, and complex workflows prepared me for enterprise-level software development.

This project showcases my ability to build secure, scalable systems for critical domains where mistakes have real consequences.

**Tech Stack**: Next.js, Node.js, PostgreSQL, PostGIS, TypeScript, Prisma  
**Lines of Code**: 8,000+  
**Database Tables**: 20+  
**User Roles**: 4  
**Status**: Production Ready  

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Prisma Documentation](https://www.prisma.io/docs)
- [PostGIS Documentation](https://postgis.net/documentation/)
- [HIPAA Compliance Guidelines](https://www.hhs.gov/hipaa/)
- [Healthcare Software Best Practices](https://www.healthit.gov/)

---

**About the Author**: Full-stack developer specializing in Next.js and secure healthcare applications. Passionate about building software that improves lives.

---

*Tags: Next.js, Node.js, PostgreSQL, Healthcare, Medical Software, Security, RBAC, Database Design, Web Development, TypeScript*
