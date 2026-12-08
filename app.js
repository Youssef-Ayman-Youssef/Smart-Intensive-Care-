/* =========================================================================
       SMART ICU — STATE, CLINICAL DATA & REAL-TIME ENGINE
       ========================================================================= */
    const STORAGE_KEY = 'smart_icu_state_v2';

    const FAST_HUGS_ITEMS = [
      { key: 'F', title: 'Feeding / Fluids', desc: 'Enteral/parenteral nutrition & IV fluid balance' },
      { key: 'A', title: 'Analgesia', desc: 'Pain assessment & analgesic titration' },
      { key: 'S1', letter: 'S', title: 'Sedation', desc: 'RASS target & daily sedation vacation' },
      { key: 'T', title: 'Thromboprophylaxis', desc: 'DVT prophylaxis (LMWH / Heparin / IPC)' },
      { key: 'H', title: 'Head up position', desc: 'Head of bed elevated 30°–45°' },
      { key: 'U', title: 'Ulcer prophylaxis', desc: 'Stress ulcer prophylaxis (PPI / H2 blocker)' },
      { key: 'G', title: 'Glycemic control', desc: 'Target blood glucose 140–180 mg/dL' },
      { key: 'S2', letter: 'S', title: 'Spontaneous breathing trial', desc: 'Daily SBT readiness & weaning check' },
      { key: 'B', title: 'Bowel care', desc: 'Bowel regimen & motility monitoring' },
      { key: 'I', title: 'Indwelling catheter removal', desc: 'Review Foley / central line necessity daily' },
      { key: 'D', title: 'Deescalation of antibiotics', desc: 'Culture review & antimicrobial stewardship' }
    ];

    const AVATAR_COLORS = [
      { id: 'blue', bg: '#d5ebfb', fg: '#2867c3' },
      { id: 'teal', bg: '#c5e0df', fg: '#0f766e' },
      { id: 'amber', bg: '#f8f0d8', fg: '#b45309' },
      { id: 'rose', bg: '#fee8ea', fg: '#a32130' },
      { id: 'sky', bg: '#e0f2fe', fg: '#0369a1' }
    ];

    const defaultState = {
      screen: 'app', // 'auth' | 'hub' | 'app'
      authMode: 'login', // 'login' | 'register'
      authRole: 'Doctor',
      activePage: 'dashboard',
      selectedPatientId: 'p1',
      patientDetailTab: 'overview', // 'overview' | 'history' | 'labs' | 'fasthugs'
      monitoringSubTab: 'vitals', // 'vitals' | 'fasthugs'
      monitoringFastHugsPatientId: 'p1',
      patientsViewMode: 'cards', // 'cards' | 'list'
      patientsFilter: 'All',
      patientsSearch: '',
      alertsFilter: 'All',
      selectedAlertId: 'a1',
      medsFilter: 'All',
      medsSearch: '',
      selectedMedId: 'm2',
      expandedMedPatients: { p1: true },
      reportPatientId: null, // null = list, or 'p1'/'p2'/'p3'
      aiPatientId: 'p3',
      liveEnabled: true,
      sidebarOpen: false,
      user: {
        name: 'Dr. Ahmad abo elil',
        email: 'ahmad.aboelil@hospital.com',
        role: 'Doctor', // 'Doctor' | 'Nurse'
        avatarColor: 'blue',
        avatarImg: ''
      },
      staff: [
        { name: 'Dr. Ahmad abo elil', role: 'Doctor' },
        { name: 'Dr. Nour Adel', role: 'Doctor' },
        { name: 'Sara Hassan', role: 'Nurse' },
        { name: 'Omar Khaled', role: 'Nurse' }
      ],
      calendar: {
        year: 2026,
        month: 11, // 0-indexed: 11 = December (or Nov)
        selectedDay: 8
      },
      tasks: [
        { id: 't1', title: 'Patient review · Bed 01', day: '2026-12-08', time: '09:00 AM', done: false, remind: true, role: 'both' },
        { id: 't2', title: 'Medication · Bed 02', day: '2026-12-08', time: '10:30 AM', done: false, remind: true, role: 'both' },
        { id: 't3', title: 'Check vitals · Bed 03', day: '2026-12-08', time: '12:00 PM', done: false, remind: true, role: 'both' },
        { id: 't4', title: 'Doctor round · All beds', day: '2026-12-08', time: '02:00 PM', done: false, remind: true, role: 'Doctor' },
        { id: 't5', title: 'ABG Follow-up · Bed 03', day: '2026-12-09', time: '08:45 AM', done: false, remind: true, role: 'both' },
        { id: 't6', title: 'FAST HUGS BID Audit', day: '2026-12-10', time: '10:00 AM', done: false, remind: false, role: 'both' }
      ],
      patients: [
        {
          id: 'p1',
          code: 'P1',
          bed: '01',
          name: 'Ahmad walid',
          status: 'Stable',
          doctor: 'Dr. Ahmad abo elil',
          admitted: 'Dec 05, 2026',
          dayInIcu: 4,
          diagnosis: 'Post-op Observation',
          support: [],
          deviceOk: true,
          visibleInMonitoring: true,
          lastUpdate: 'Just now',
          vitals: { hr: 78, spo2: 98, temp: 36.7, rr: 16, sbp: 118, dbp: 76, map: 90, gcs: 15, pain: 2 },
          trends: {
            hr: [74, 76, 79, 75, 80, 77, 78, 78],
            spo2: [97, 98, 98, 97, 99, 98, 98, 98],
            temp: [36.6, 36.7, 36.8, 36.7, 36.9, 36.8, 36.7, 36.7]
          },
          risk: { score: 18, level: 'Low risk', factors: ['Heart rate steady', 'SpO2 stable', 'Normal electrolytes'] },
          history: {
            personal: {
              name: 'Ahmad walid',
              age: '48 years',
              sex: 'Male',
              occupation: 'Civil Engineer',
              specialHabits: 'Non-smoker, no alcohol, moderate caffeine intake'
            },
            complaint: 'Mild epigastric discomfort and post-operative monitoring',
            duration: '3 days',
            hpi: 'Admitted to ICU following elective laparoscopic cholecystectomy with transient intraoperative hypotension. Hemodynamically stable since transfer, tolerating oral fluids with minimal incision pain controlled on paracetamol.',
            past: {
              operations: 'Laparoscopic cholecystectomy (Dec 2026), Appendectomy (2012)',
              diseases: 'Controlled Essential Hypertension (5 years)',
              medications: 'Amlodipine 5 mg OD, Omeprazole 40 mg OD'
            },
            family: 'Father had Type 2 Diabetes Mellitus; no family history of cardiac disease.'
          },
          labs: {
            updatedAt: 'Today · 08:15 AM',
            cbc: { wbc: 7.4, rbc: 4.8, hb: 13.9, hct: 41.5, plt: 245 },
            kft: { creatinine: 0.9, urea: 28, egfr: 92 },
            lft: { alt: 26, ast: 24, bilirubin: 0.8, albumin: 4.1, alp: 78 },
            electrolytes: { na: 139, k: 4.1, ca: 9.2 },
            crp: 6.4,
            abg: { ph: 7.40, paco2: 39, pao2: 94, hco3: 24, sao2: 98, lactate: 1.1 }
          },
          fastHugs: {
            F: { done: true, note: 'Soft oral diet + maintenance NS 60 mL/h' },
            A: { done: true, note: 'Paracetamol 500 mg PO q8h, Pain 2/10' },
            S1: { done: true, note: 'Awake & alert (RASS 0), no sedation' },
            T: { done: true, note: 'Enoxaparin 40 mg SC daily' },
            H: { done: true, note: 'HOB elevated 30°' },
            U: { done: true, note: 'Omeprazole 40 mg PO daily' },
            G: { done: true, note: 'RBS 128 mg/dL, within target' },
            S2: { done: true, note: 'Spontaneously breathing on room air' },
            B: { done: true, note: 'Bowel sounds positive, passing flatus' },
            I: { done: true, note: 'Foley catheter removed today' },
            D: { done: true, note: 'Prophylactic antibiotic completed' }
          },
          timeline: [
            { time: '12:34 AM', event: 'Vitals recorded', details: 'HR 78 · SpO2 98% · Temp 36.7°C', status: 'Stable' },
            { time: '10:30 PM', event: 'Medication given', details: 'Paracetamol 500 mg (Oral)', status: 'Given' },
            { time: '09:45 PM', event: 'Alert resolved', details: 'High heart rate resolved', status: 'Resolved' },
            { time: '06:10 PM', event: 'Vitals recorded', details: 'HR 82 · SpO2 97% · Temp 36.9°C', status: 'Stable' },
            { time: '02:00 PM', event: 'Doctor round', details: 'Dr. Ahmad abo elil — stable for step-down review', status: 'Reviewed' }
          ],
          doctorNote: 'Patient recovering smoothly post-op. Vitals and labs are within normal limits; plan transfer to surgical ward tomorrow morning.'
        },
        {
          id: 'p2',
          code: 'P2',
          bed: '02',
          name: 'Rana walid',
          status: 'Watch',
          doctor: 'Dr. Ahmad abo elil',
          admitted: 'Dec 06, 2026',
          dayInIcu: 3,
          diagnosis: 'Community-Acquired Pneumonia',
          support: ['O2'],
          deviceOk: true,
          visibleInMonitoring: true,
          lastUpdate: 'Just now',
          vitals: { hr: 99, spo2: 93, temp: 38.7, rr: 21, sbp: 108, dbp: 68, map: 81, gcs: 14, pain: 4 },
          trends: {
            hr: [92, 95, 94, 98, 101, 97, 99, 99],
            spo2: [95, 94, 94, 93, 92, 93, 93, 93],
            temp: [37.9, 38.1, 38.3, 38.5, 38.6, 38.8, 38.7, 38.7]
          },
          risk: { score: 54, level: 'Moderate risk', factors: ['Temperature rising (38.7°C)', 'SpO2 trending down (93%)', 'Elevated CRP & WBC'] },
          history: {
            personal: {
              name: 'Rana walid',
              age: '54 years',
              sex: 'Female',
              occupation: 'School Teacher',
              specialHabits: 'Non-smoker, passive smoke exposure at home'
            },
            complaint: 'High-grade fever, productive cough, and progressive dyspnea',
            duration: '5 days',
            hpi: 'Presented with 5-day history of fever reaching 39°C, yellowish sputum, and shortness of breath. Chest X-ray showed right lower lobe consolidation. Placed on 4L/min nasal cannula O2 and IV Ceftriaxone.',
            past: {
              operations: 'Cesarean section (2004)',
              diseases: 'Type 2 Diabetes Mellitus (8 years), Mild Asthma',
              medications: 'Metformin 850 mg BID, Salbutamol inhaler PRN'
            },
            family: 'Mother had bronchial asthma; sister has Type 2 Diabetes.'
          },
          labs: {
            updatedAt: 'Today · 09:00 AM',
            cbc: { wbc: 14.8, rbc: 4.3, hb: 12.1, hct: 36.8, plt: 310 },
            kft: { creatinine: 1.1, urea: 38, egfr: 68 },
            lft: { alt: 34, ast: 31, bilirubin: 0.9, albumin: 3.6, alp: 92 },
            electrolytes: { na: 135, k: 3.8, ca: 8.8 },
            crp: 86.5,
            abg: { ph: 7.45, paco2: 33, pao2: 72, hco3: 23, sao2: 93, lactate: 1.8 }
          },
          fastHugs: {
            F: { done: true, note: 'Diabetic oral diet + IV hydration' },
            A: { done: true, note: 'Paracetamol IV PRN fever/pleuritic pain' },
            S1: { done: true, note: 'No sedation required (RASS 0)' },
            T: { done: true, note: 'Heparin 5,000 IU SC/IV q12h' },
            H: { done: true, note: 'HOB elevated 45° for oxygenation' },
            U: { done: false, note: 'Review need for PPI' },
            G: { done: true, note: 'Sliding scale insulin, RBS 164 mg/dL' },
            S2: { done: true, note: 'Non-intubated, on 4L nasal O2' },
            B: { done: true, note: 'Normal bowel motion yesterday' },
            I: { done: false, note: 'Assess peripheral IV site for phlebitis' },
            D: { done: false, note: 'Awaiting sputum culture & sensitivity (48h)' }
          },
          timeline: [
            { time: '12:44 AM', event: 'Vitals recorded', details: 'HR 99 · SpO2 93% · Temp 38.7°C', status: 'Watch' },
            { time: '09:45 AM', event: 'Alert triggered', details: 'High temperature 38.7°C', status: 'Watch' },
            { time: '08:20 AM', event: 'Alert resolved', details: 'Movement detected — patient repositioned', status: 'Resolved' },
            { time: '02:00 PM', event: 'Doctor round', details: 'Dr. Ahmad abo elil — continue Ceftriaxone, monitor SpO2', status: 'Reviewed' }
          ],
          doctorNote: 'Febrile spike noted at 09:45 AM. Continue IV Ceftriaxone, monitor oxygen saturation closely, and review blood/sputum cultures once available.'
        },
        {
          id: 'p3',
          code: 'P3',
          bed: '03',
          name: 'Laila Gamal',
          status: 'Critical',
          doctor: 'Dr. Ahmad abo elil',
          admitted: 'Dec 04, 2026',
          dayInIcu: 5,
          diagnosis: 'Acute Respiratory Failure & Sepsis',
          support: ['VENT', 'O2'],
          deviceOk: true,
          visibleInMonitoring: true,
          lastUpdate: 'Just now',
          vitals: { hr: 106, spo2: 91, temp: 38.4, rr: 25, sbp: 88, dbp: 54, map: 65, gcs: 10, pain: 7 },
          trends: {
            hr: [94, 96, 99, 102, 104, 105, 106, 106],
            spo2: [96, 95, 95, 94, 93, 92, 91, 91],
            temp: [37.4, 37.6, 37.9, 38.1, 38.3, 38.4, 38.4, 38.4]
          },
          risk: { score: 81, level: 'High risk', factors: ['Heart rate elevated (106 bpm)', 'SpO2 below target range (91%)', 'MAP borderline (65 mmHg) & high lactate'] },
          history: {
            personal: {
              name: 'Laila Gamal',
              age: '63 years',
              sex: 'Female',
              occupation: 'Retired Accountant',
              specialHabits: 'Heavy smoker (30 pack-years, quit 1 year ago)'
            },
            complaint: 'Severe shortness of breath, confusion, and low blood pressure',
            duration: '2 days',
            hpi: 'Transferred from ER with acute hypoxemic respiratory failure secondary to severe urosepsis and COPD exacerbation. Required endotracheal intubation and mechanical ventilation (SIMV, FiO2 60%, PEEP 8). Currently on low-dose norepinephrine infusion.',
            past: {
              operations: 'Total knee replacement (2019)',
              diseases: 'COPD, Type 2 Diabetes Mellitus, Stage 3 CKD, Hypertension',
              medications: 'Tiotropium inhaler, Insulin glargine 20U HS, Losartan 50 mg'
            },
            family: 'Brother had myocardial infarction at age 60; mother had hypertension.'
          },
          labs: {
            updatedAt: 'Today · 09:30 AM',
            cbc: { wbc: 19.6, rbc: 3.7, hb: 10.4, hct: 31.2, plt: 118 },
            kft: { creatinine: 2.4, urea: 74, egfr: 24 },
            lft: { alt: 68, ast: 75, bilirubin: 1.9, albumin: 2.8, alp: 135 },
            electrolytes: { na: 131, k: 5.4, ca: 8.1 },
            crp: 164.0,
            abg: { ph: 7.29, paco2: 52, pao2: 64, hco3: 20, sao2: 91, lactate: 3.6 }
          },
          fastHugs: {
            F: { done: true, note: 'NG tube enteral feeding at 40 mL/h' },
            A: { done: true, note: 'Fentanyl infusion 25 mcg/h' },
            S1: { done: true, note: 'Propofol titrated to RASS -2' },
            T: { done: true, note: 'IPC boots + renal-adjusted UFH' },
            H: { done: true, note: 'HOB elevated 35° strictly maintained' },
            U: { done: true, note: 'Pantoprazole 40 mg IV daily' },
            G: { done: true, note: 'Regular Insulin 6 units SC; RBS 192 mg/dL' },
            S2: { done: false, note: 'Not ready for SBT — high FiO2 & vasopressor' },
            B: { done: false, note: 'No bowel motion x 48h — start lactulose' },
            I: { done: false, note: 'Central line day 5 & Foley in situ — monitor closely' },
            D: { done: false, note: 'Broad-spectrum Meropenem; pending blood culture' }
          },
          timeline: [
            { time: '10:24 AM', event: 'Vitals recorded', details: 'HR 106 · SpO2 91% · BP 88/54 · Temp 38.4°C', status: 'Critical' },
            { time: '10:12 AM', event: 'Alert triggered', details: 'High heart rate & Low SpO2', status: 'UnResolved' },
            { time: '09:30 AM', event: 'Labs updated', details: 'ABG pH 7.29 · Lactate 3.6 · K+ 5.4', status: 'Critical' },
            { time: '08:00 AM', event: 'Doctor round', details: 'Dr. Ahmad abo elil — adjust PEEP, repeat ABG in 2h', status: 'Reviewed' }
          ],
          doctorNote: 'Critical status: respiratory acidosis with hyperkalemia (K+ 5.4) and elevated lactate (3.6). Repeat ABG in 2 hours and titrate norepinephrine to keep MAP > 65 mmHg.'
        }
      ],
      alerts: [
        { id: 'a1', title: 'High heart rate', detail: 'HR 106 bpm', patientId: 'p3', bed: 'Bed 03', patientName: 'Laila Gamal', time: '10:12 AM', severity: 'Critical', status: 'Active' },
        { id: 'a2', title: 'High temperature', detail: '38.7 °C', patientId: 'p2', bed: 'Bed 02', patientName: 'Rana walid', time: '09:45 AM', severity: 'Watch', status: 'Active' },
        { id: 'a3', title: 'Low SpO2', detail: '91%', patientId: 'p3', bed: 'Bed 03', patientName: 'Laila Gamal', time: '09:20 AM', severity: 'Critical', status: 'Active' },
        { id: 'a4', title: 'Device offline', detail: 'Pulse ox sensor intermittent', patientId: 'p1', bed: 'Bed 01', patientName: 'Ahmad walid', time: '08:50 AM', severity: 'Watch', status: 'Active' },
        { id: 'a5', title: 'Movement detected', detail: 'Patient moved from bed', patientId: 'p2', bed: 'Bed 02', patientName: 'Rana walid', time: '08:20 AM', severity: 'Resolved', status: 'Resolved' },
        { id: 'a6', title: 'High heart rate', detail: 'HR back to 82 bpm', patientId: 'p1', bed: 'Bed 01', patientName: 'Ahmad walid', time: '07:40 AM', severity: 'Resolved', status: 'Resolved' }
      ],
      escalations: [
        { id: 'e1', text: 'Bed 02 · High temperature → Dr. Ahmad · 09:50 AM' }
      ],
      medications: [
        { id: 'm1', name: 'Paracetamol', route: 'Oral', freq: 'q8h', patientId: 'p1', patientName: 'Ahmad walid', bed: 'Bed 01', dose: '500 mg', time: '09:00 AM', status: 'Given' },
        { id: 'm5', name: 'Omeprazole', route: 'Oral', freq: 'OD', patientId: 'p1', patientName: 'Ahmad walid', bed: 'Bed 01', dose: '40 mg', time: '04:30 PM', status: 'Upcoming' },
        { id: 'm8', name: 'Enoxaparin', route: 'Subcutaneous', freq: 'OD', patientId: 'p1', patientName: 'Ahmad walid', bed: 'Bed 01', dose: '40 mg', time: '08:00 PM', status: 'Upcoming' },
        { id: 'm9', name: 'Amlodipine', route: 'Oral', freq: 'OD', patientId: 'p1', patientName: 'Ahmad walid', bed: 'Bed 01', dose: '5 mg', time: '08:00 AM', status: 'Given' },

        { id: 'm2', name: 'Heparin', route: 'IV', freq: 'q12h', patientId: 'p2', patientName: 'Rana walid', bed: 'Bed 02', dose: '5,000 IU', time: '10:30 AM', status: 'Due' },
        { id: 'm4', name: 'Ceftriaxone', route: 'IV', freq: 'q12h', patientId: 'p2', patientName: 'Rana walid', bed: 'Bed 02', dose: '1 g', time: '02:00 PM', status: 'Upcoming' },
        { id: 'm10', name: 'Azithromycin', route: 'IV', freq: 'OD', patientId: 'p2', patientName: 'Rana walid', bed: 'Bed 02', dose: '500 mg', time: '08:00 AM', status: 'Given' },
        { id: 'm11', name: 'Salbutamol Nebulizer', route: 'Inhalation', freq: 'q6h', patientId: 'p2', patientName: 'Rana walid', bed: 'Bed 02', dose: '5 mg', time: '12:00 PM', status: 'Upcoming' },

        { id: 'm7', name: 'Meropenem', route: 'IV', freq: 'q8h', patientId: 'p3', patientName: 'Laila Gamal', bed: 'Bed 03', dose: '1 g', time: '08:00 AM', status: 'Given' },
        { id: 'm3', name: 'Insulin (regular)', route: 'Subcutaneous', freq: 'q6h', patientId: 'p3', patientName: 'Laila Gamal', bed: 'Bed 03', dose: '6 units', time: '12:00 PM', status: 'Due' },
        { id: 'm6', name: 'Furosemide', route: 'IV', freq: 'q12h', patientId: 'p3', patientName: 'Laila Gamal', bed: 'Bed 03', dose: '20 mg', time: '06:00 PM', status: 'Upcoming' },
        { id: 'm12', name: 'Norepinephrine', route: 'IV Infusion', freq: 'Continuous', patientId: 'p3', patientName: 'Laila Gamal', bed: 'Bed 03', dose: '0.08 mcg/kg/min', time: 'Active', status: 'Given' },
        { id: 'm13', name: 'Pantoprazole', route: 'IV', freq: 'OD', patientId: 'p3', patientName: 'Laila Gamal', bed: 'Bed 03', dose: '40 mg', time: '09:00 AM', status: 'Given' }
      ]
    };

    let state = loadState();
    let ecgAnimFrame = null;
    let ecgPhase = 0;
    let liveInterval = null;

    function loadState() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.screen === 'hub') parsed.screen = 'app';
          return Object.assign({}, defaultState, parsed);
        }
      } catch (e) {}
      return JSON.parse(JSON.stringify(defaultState));
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {}
    }

    function showToast(msg) {
      const root = document.getElementById('toast-root');
      const el = document.createElement('div');
      el.className = 'toast';
      el.textContent = msg;
      root.appendChild(el);
      setTimeout(() => el.remove(), 3200);
    }

    function escapeHtml(str) {
      return String(str ?? '').replace(/[&<>"']/g, s => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[s]));
    }

    function getActiveAlertsCount() {
      return state.alerts.filter(a => a.status === 'Active').length;
    }

    function getPatientPriorityInfo(p) {
      let score = 0;
      const reasons = [];
      if (p.vitals.spo2 <= 91) { score += 50 + (92 - p.vitals.spo2) * 5; reasons.push(`SpO2 critically low (${p.vitals.spo2}%)`); }
      else if (p.vitals.spo2 <= 94) { score += 26 + (95 - p.vitals.spo2) * 3; reasons.push(`SpO2 low (${p.vitals.spo2}%)`); }
      if (p.vitals.hr >= 105 || p.vitals.hr <= 50) { score += 32 + Math.abs(p.vitals.hr - 80) * 0.4; reasons.push(`Heart rate abnormal (${p.vitals.hr} bpm)`); }
      else if (p.vitals.hr >= 96) { score += 16; reasons.push(`Heart rate elevated (${p.vitals.hr} bpm)`); }
      if (p.vitals.temp >= 38.5) { score += 24; reasons.push(`High temperature (${p.vitals.temp}°C)`); }
      else if (p.vitals.temp >= 37.8) { score += 12; reasons.push(`Mild fever (${p.vitals.temp}°C)`); }
      if (p.vitals.map && p.vitals.map < 66) { score += 28; reasons.push(`Low MAP (${p.vitals.map} mmHg)`); }
      if (p.status === 'Critical') score = Math.max(score, 60);
      else if (p.status === 'Watch') score = Math.max(score, 28);

      const level = (p.status === 'Critical' || score >= 75) ? 'HIGH' : (p.status === 'Watch' || score >= 22) ? 'MED' : 'STABLE';
      const cls = level === 'HIGH' ? 'critical' : level === 'MED' ? 'watch' : 'stable';
      const reason = reasons[0] || `Vitals stable · HR ${p.vitals.hr} · SpO2 ${p.vitals.spo2}%`;
      return { score, level, cls, reason };
    }

    function getStatusClass(status) {
      const s = (status || '').toLowerCase();
      if (s.includes('critical') || s.includes('high') || s.includes('unresolved') || s.includes('unstable')) return 'critical';
      if (s.includes('watch') || s.includes('moderate') || s.includes('due')) return 'watch';
      if (s.includes('stable') || s.includes('resolved') || s.includes('low') || s.includes('given')) return 'stable';
      return 'info';
    }

    function getLabFlag(val, low, high) {
      const n = parseFloat(val);
      if (isNaN(n)) return { cls: 'normal', label: '—' };
      if (n < low) return { cls: 'low', label: 'LOW' };
      if (n > high) return { cls: 'high', label: 'HIGH' };
      return { cls: 'normal', label: 'Normal' };
    }

    /* ================= INLINE SVG ICONS ================= */
    const ICONS = {
      logo: `<svg width="38" height="34" viewBox="0 0 42 36" fill="none"><path d="M21 33.5C21 33.5 4 22.8 4 11.8C4 6.7 8 3 12.8 3C16.1 3 19.1 4.9 21 7.8C22.9 4.9 25.9 3 29.2 3C34 3 38 6.7 38 11.8C38 22.8 21 33.5 21 33.5Z" stroke="#d5ebfb" stroke-width="2.4" stroke-linejoin="round"/><path d="M9 17H14.5L17 11.5L20.5 23L23.5 15L25.5 17H33" stroke="#39bbea" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      dashboard: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z"/></svg>`,
      patients: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
      monitoring: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/><path d="M6 12h3l2-3 2 6 2-3h3"/></svg>`,
      alerts: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
      calendar: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
      medications: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.5 20.5L20.5 10.5a4.95 4.95 0 1 0-7-7L3.5 13.5a4.95 4.95 0 1 0 7 7z"/><line x1="8.5" y1="8.5" x2="15.5" y2="15.5"/></svg>`,
      reports: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
      ai: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>`,
      settings: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
      lock: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
      logout: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
      search: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
      qr: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20h2"/></svg>`,
      chevron: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9 18 15 12 9 6"/></svg>`,
      check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>`,
      menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`
    };

    /* ================= SVG SPARKLINE & RING HELPERS ================= */
    function renderSparkline(data, color = '#2867c3', w = 120, h = 34, fill = false) {
      if (!data || !data.length) return '';
      const min = Math.min(...data) - 1;
      const max = Math.max(...data) + 1;
      const range = max - min || 1;
      const pts = data.map((v, i) => {
        const x = (i / Math.max(1, data.length - 1)) * (w - 4) + 2;
        const y = h - 4 - ((v - min) / range) * (h - 8);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      }).join(' ');
      const area = fill ? `<polygon points="2,${h-2} ${pts} ${w-2},${h-2}" fill="${color}" fill-opacity="0.14"/>` : '';
      return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;overflow:visible">${area}<polyline fill="none" stroke="${color}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" points="${pts}"/></svg>`;
    }

    function renderRing(pct, color, label, val, sub) {
      const r = 16;
      const c = 2 * Math.PI * r;
      const offset = c - (Math.min(100, Math.max(0, pct)) / 100) * c;
      return `
        <div class="ring-card">
          <svg class="ring-svg" viewBox="0 0 42 42">
            <circle cx="21" cy="21" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="4.5"/>
            <circle cx="21" cy="21" r="${r}" fill="none" stroke="${color}" stroke-width="4.5" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" stroke-linecap="round"/>
          </svg>
          <div>
            <div class="ring-label">${label}</div>
            <div class="ring-val">${val}</div>
            <div class="ring-sub">${sub}</div>
          </div>
        </div>`;
    }

    function render24hChart(p, showTemp = true) {
      const w = 580, h = 190, padL = 16, padR = 16, padT = 18, padB = 26;
      const plotW = w - padL - padR, plotH = h - padT - padB;
      const mapSeries = (arr, min, max) => arr.map((v, i) => {
        const x = padL + (i / Math.max(1, arr.length - 1)) * plotW;
        const y = padT + plotH - ((v - min) / (max - min || 1)) * plotH;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      }).join(' ');
      const hrPts = mapSeries(p.trends.hr, 55, 130);
      const spo2Pts = mapSeries(p.trends.spo2, 82, 100);
      const tempPts = mapSeries(p.trends.temp, 35.5, 40.0);
      const gridY = [0, 0.25, 0.5, 0.75, 1].map(t => `<line x1="${padL}" y1="${(padT + t*plotH).toFixed(1)}" x2="${w-padR}" y2="${(padT + t*plotH).toFixed(1)}" stroke="#dce5ee" stroke-dasharray="4 4"/>`).join('');
      const labels = ['12 AM', '6 AM', '12 PM', '6 PM', 'Now'].map((lbl, i) => `<text x="${(padL + (i/4)*plotW).toFixed(1)}" y="${h-6}" fill="#728191" font-size="11" text-anchor="${i===0?'start':i===4?'end':'middle'}">${lbl}</text>`).join('');
      return `
        <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block">
          ${gridY}
          <polyline fill="none" stroke="#2867c3" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${hrPts}"/>
          <polyline fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${spo2Pts}"/>
          ${showTemp ? `<polyline fill="none" stroke="#d97706" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${tempPts}"/>` : ''}
          ${labels}
        </svg>`;
    }

    function getUserAvatarHtml(size = 36) {
      const c = AVATAR_COLORS.find(x => x.id === state.user.avatarColor) || AVATAR_COLORS[0];
      if (state.user.avatarImg) {
        return `<div class="user-avatar-sm" style="width:${size}px;height:${size}px"><img src="${state.user.avatarImg}" alt="Profile"/></div>`;
      }
      const initials = state.user.name.replace(/^Dr\.\s*/i, '').split(' ').map(s => s[0]).join('').slice(0, 2).toUpperCase() || 'DR';
      return `<div class="user-avatar-sm" style="width:${size}px;height:${size}px;background:${c.bg};color:${c.fg};font-size:${Math.round(size*0.36)}px">${escapeHtml(initials)}</div>`;
    }

    /* ================= SCREEN RENDERERS ================= */
    function renderAuthScreen() {
      const isReg = state.authMode === 'register';
      return `
        <div class="auth-screen">
          <div class="auth-left">
            <div class="brand-lockup">
              ${ICONS.logo}
              <div>
                <div class="brand-title">smart icu</div>
                <div class="brand-tagline">Care.Monitor.Save lives</div>
              </div>
            </div>
            <div class="auth-hero">
              <h1>Care.<br/>Monitor.<br/><span>Save lives.</span></h1>
              <p>Smart intensive care monitoring for doctors and nurses — live vitals, structured clinical history, labs, and FAST HUGS BID management.</p>
            </div>
            <svg class="auth-ecg" viewBox="0 0 380 70" fill="none">
              <path d="M0 40 H55 L72 18 L92 60 L110 30 L125 40 H380" stroke="#39bbea" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="auth-right">
            <div class="auth-card">
              <h2>${isReg ? 'Create your account' : 'Welcome back'}</h2>
              <p class="subtitle">${isReg ? 'Join your ICU team on Smart ICU.' : 'Sign in to access your Smart ICU shift.'}</p>
              <form id="auth-form">
                ${isReg ? `
                  <div class="form-group">
                    <label class="form-label">Full name</label>
                    <input class="form-input" id="auth-name" type="text" required value="${state.authRole === 'Doctor' ? 'Dr. Ahmad abo elil' : 'Sara Hassan'}" placeholder="Dr. Ahmad abo elil"/>
                  </div>` : ''}
                <div class="form-group">
                  <label class="form-label">Email</label>
                  <input class="form-input" id="auth-email" type="email" required value="${state.authRole === 'Doctor' ? 'ahmad.aboelil@hospital.com' : 'sara.hassan@hospital.com'}" placeholder="name@hospital.com"/>
                </div>
                <div class="form-group">
                  <label class="form-label">Role</label>
                  <div class="role-toggle">
                    <button type="button" class="role-btn ${state.authRole === 'Doctor' ? 'active' : ''}" data-auth-role="Doctor">Doctor</button>
                    <button type="button" class="role-btn ${state.authRole === 'Nurse' ? 'active' : ''}" data-auth-role="Nurse">Nurse</button>
                  </div>
                  <div style="font-size:11.5px;color:var(--text-muted);margin-top:6px;">Your role decides which screens you can open (Reports & AI are Doctor-only).</div>
                </div>
                <div class="form-group">
                  <label class="form-label">Password</label>
                  <input class="form-input" id="auth-pass" type="password" required value="••••••••" />
                </div>
                ${isReg ? `
                  <div class="form-group">
                    <label class="form-label">Confirm password</label>
                    <input class="form-input" id="auth-pass2" type="password" required value="••••••••" />
                  </div>` : `
                  <div style="margin-bottom:16px">
                    <button type="button" id="forgot-pass-btn" style="color:var(--critical-text);font-size:13px;font-weight:600">Forget password?</button>
                  </div>`}
                <button type="submit" class="btn-primary btn-full" style="padding:13px;margin-top:6px">${isReg ? 'Register' : 'Login'}</button>
              </form>
              <div style="text-align:center;margin-top:18px;font-size:13.5px;color:var(--text-secondary)">
                ${isReg ? 'Already have an account?' : "Don't have an account?"}
                <button type="button" id="toggle-auth-mode" style="color:var(--royal);font-weight:700;margin-left:4px">${isReg ? 'Login' : 'Register'}</button>
              </div>
            </div>
          </div>
        </div>`;
    }


    function renderAppShell() {
      const isNurse = state.user.role === 'Nurse';
      const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: ICONS.dashboard, locked: false },
        { id: 'patients', label: 'Patients', icon: ICONS.patients, locked: false },
        { id: 'monitoring', label: 'Monitoring', icon: ICONS.monitoring, locked: false },
        { id: 'alerts', label: 'Alerts', icon: ICONS.alerts, locked: false },
        { id: 'calendar', label: 'Calendar', icon: ICONS.calendar, locked: false },
        { id: 'medications', label: 'Medications', icon: ICONS.medications, locked: false },
        { id: 'reports', label: 'Reports', icon: ICONS.reports, locked: isNurse },
        { id: 'ai', label: 'AI', icon: ICONS.ai, locked: isNurse },
        { id: 'settings', label: 'Settings', icon: ICONS.settings, locked: false }
      ];

      const headerMeta = getPageHeaderMeta();
      return `
        <div class="app-shell">
          <div class="sidebar-overlay ${state.sidebarOpen ? 'open' : ''}" id="sidebar-overlay"></div>
          <aside class="sidebar ${state.sidebarOpen ? 'open' : ''}">
            <div class="sidebar-brand">
              <div class="brand-lockup">
                ${ICONS.logo}
                <div>
                  <div class="brand-title" style="font-size:22px">smart icu</div>
                  <div class="brand-tagline">Care.Monitor.Save lives</div>
                </div>
              </div>
            </div>
            <nav class="sidebar-nav">
              ${navItems.map(item => `
                <button class="nav-item ${state.activePage === item.id || (state.activePage === 'patient-detail' && item.id === 'patients') ? 'active' : ''} ${item.locked ? 'locked' : ''}" data-nav="${item.id}">
                  ${item.icon}
                  <span>${item.label}</span>
                  ${item.locked ? `<span class="lock-icon">${ICONS.lock}</span>` : ''}
                </button>`).join('')}
            </nav>
            <div class="sidebar-footer">
              <div class="role-quick-switch" title="Switch Demo Role">
                <button class="role-quick-btn ${!isNurse ? 'active' : ''}" data-switch-role="Doctor">Doctor</button>
                <button class="role-quick-btn ${isNurse ? 'active' : ''}" data-switch-role="Nurse">Nurse</button>
              </div>
              <div class="sidebar-user">
                ${getUserAvatarHtml(36)}
                <div class="sidebar-user-info">
                  <div class="sidebar-user-name">${escapeHtml(state.user.name)}</div>
                  <div class="sidebar-user-role">${escapeHtml(state.user.role)}</div>
                </div>
                <button class="logout-btn" id="logout-btn" title="Sign out / Login screen">${ICONS.logout}</button>
              </div>
            </div>
          </aside>

          <main class="main-area">
            <header class="topbar">
              <div class="topbar-left">
                <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Menu">${ICONS.menu}</button>
                <div>
                  <h1 class="page-title">${headerMeta.title}</h1>
                  <div class="page-subtitle">${headerMeta.subtitle}</div>
                </div>
              </div>
              <div class="topbar-right">
                ${isNurse ? `<span class="badge badge-info">Nurse</span>` : ''}
                <button class="live-pill" id="toggle-live-btn" title="Click to pause/resume 2s live vitals refresh">
                  <span class="live-dot ${state.liveEnabled ? '' : 'paused'}"></span>
                  <span>${state.liveEnabled ? 'LIVE' : 'PAUSED'} · <span id="live-clock">${formatClock()}</span></span>
                </button>
                <div class="date-chip">${ICONS.calendar} <span>${formatNowDate(false)}</span></div>
                <button class="bell-btn" data-nav="alerts" title="Active Alerts">
                  ${ICONS.alerts}
                  <span class="bell-badge" id="topbar-alert-count">${getActiveAlertsCount()}</span>
                </button>
                <button data-nav="settings" title="Profile settings">${getUserAvatarHtml(38)}</button>
              </div>
            </header>

            <div class="content-wrap">
              ${renderActivePage()}
            </div>
          </main>
        </div>`;
    }

    function getPageHeaderMeta() {
      const isNurse = state.user.role === 'Nurse';
      const firstName = state.user.name.split(' ').slice(0, state.user.name.startsWith('Dr.') ? 2 : 1).join(' ');
      switch (state.activePage) {
        case 'dashboard':
          return { title: `Good Morning, ${escapeHtml(firstName)}`, subtitle: isNurse ? 'Your shift · Beds 01, 02, 03 · Auto-refreshing every 2s' : "Here's what's happening in your ICU today · Live Command Center" };
        case 'patients':
          return { title: isNurse ? 'My patients' : 'Patients', subtitle: isNurse ? 'Assigned beds only' : 'Search by bed number, patient name, or clinical status' };
        case 'patient-detail': {
          const p = state.patients.find(x => x.id === state.selectedPatientId) || state.patients[0];
          return { title: 'Patient record & history', subtitle: `${escapeHtml(p.name)} · Bed ${p.bed}${isNurse ? ' · view only' : ''}` };
        }
        case 'monitoring':
          return { title: 'Monitoring & FAST HUGS BID', subtitle: isNurse ? 'Live vitals & daily ICU management for assigned beds' : 'Live vitals, ECG waveforms & FAST HUGS BID checklist' };
        case 'alerts':
          return { title: 'Alerts', subtitle: isNurse ? 'Acknowledge, then escalate to the doctor' : 'Active and resolved clinical alerts' };
        case 'calendar':
          return { title: 'Calendar', subtitle: isNurse ? 'Shift tasks and reminders' : 'Add a task on any day and set a reminder' };
        case 'medications':
          return { title: 'Medications', subtitle: isNurse ? 'Verify patient and dose, then mark as given' : 'Medication list & prescriptions for all beds' };
        case 'reports': {
          if (isNurse) return { title: 'Reports', subtitle: 'Doctor only' };
          if (state.reportPatientId) {
            const p = state.patients.find(x => x.id === state.reportPatientId);
            return { title: `Report on ${p ? p.code : ''}`, subtitle: p ? `${escapeHtml(p.name)} · Bed ${p.bed} · Includes History, Last Medications & Labs` : '' };
          }
          return { title: 'Reports', subtitle: 'Select a patient to view full clinical report (History, Last Medications & Labs)' };
        }
        case 'ai':
          return { title: 'AI risk analysis', subtitle: isNurse ? 'Doctor only' : 'AI assists medical staff and does not replace clinical decisions' };
        case 'settings':
          return { title: 'Profile settings', subtitle: isNurse ? 'Name, photo and assigned patients' : 'Manage your team, name and profile picture' };
        default:
          return { title: 'Smart ICU', subtitle: '' };
      }
    }

    function renderActivePage() {
      const isNurse = state.user.role === 'Nurse';
      if (isNurse && (state.activePage === 'reports' || state.activePage === 'ai')) {
        return renderAccessDenied();
      }
      switch (state.activePage) {
        case 'dashboard': return renderDashboard();
        case 'patients': return renderPatients();
        case 'patient-detail': return renderPatientDetail();
        case 'monitoring': return renderMonitoring();
        case 'alerts': return renderAlerts();
        case 'calendar': return renderCalendar();
        case 'medications': return renderMedications();
        case 'reports': return state.reportPatientId ? renderReportDetail() : renderReportsList();
        case 'ai': return renderAI();
        case 'settings': return renderSettings();
        default: return renderDashboard();
      }
    }

    /* ================= 1. DASHBOARD ================= */
    function renderDashboard() {
      const isNurse = state.user.role === 'Nurse';
      const totalBeds = 5;
      const occupied = state.patients.length;
      const available = Math.max(0, totalBeds - occupied);
      const critCount = state.patients.filter(p => p.status === 'Critical').length;
      const activeAlerts = state.alerts.filter(a => a.status === 'Active');
      const critAlerts = activeAlerts.filter(a => a.severity === 'Critical').length;
      const watchAlerts = activeAlerts.filter(a => a.severity === 'Watch').length;
      const resolvedAlerts = state.alerts.filter(a => a.status === 'Resolved').length;
      const ventCount = state.patients.filter(p => p.support.includes('VENT')).length;
      const o2Count = state.patients.filter(p => p.support.includes('O2')).length;
      const todayStr = '2026-12-08';
      const todayTasks = state.tasks.filter(t => t.day === todayStr);

      return `
        <div class="kpi-grid-4">
          <div class="kpi-card">
            <div>
              <div class="kpi-label">ICU Patients</div>
              <div class="kpi-value">${occupied}</div>
              <div class="kpi-sub">of ${totalBeds} beds occupied</div>
            </div>
            ${renderSparkline([2, 3, 2, 3, 3, occupied], '#2867c3', 84, 34, true)}
          </div>
          <div class="kpi-card stable">
            <div>
              <div class="kpi-label">Available Beds</div>
              <div class="kpi-value">${available}</div>
              <div class="kpi-sub">${Math.round((available/totalBeds)*100)}% ready for admission</div>
            </div>
            ${renderSparkline([3, 2, 3, 2, 2, available], '#0f766e', 84, 34, true)}
          </div>
          <div class="kpi-card critical">
            <div>
              <div class="kpi-label">Active Alerts</div>
              <div class="kpi-value" style="color:var(--critical-text)">${activeAlerts.length}</div>
              <div class="kpi-sub">${critAlerts} critical · ${watchAlerts} watch</div>
            </div>
            ${renderSparkline([2, 4, 5, 3, 4, activeAlerts.length], '#a32130', 84, 34, true)}
          </div>
          <div class="kpi-card cyan">
            <div>
              <div class="kpi-label">Scan QR</div>
              <div style="font-size:13px;color:var(--text-secondary);margin:4px 0 8px">Open a bed or patient code</div>
              <button class="btn-primary btn-sm" id="open-qr-modal">${ICONS.qr} Scan</button>
            </div>
          </div>
        </div>

        <div class="ring-grid-6">
          ${renderRing(Math.round((occupied/totalBeds)*100), '#0f766e', 'Bed Occupancy', `${Math.round((occupied/totalBeds)*100)}%`, `${occupied} / ${totalBeds}`)}
          ${renderRing(Math.round((ventCount/Math.max(1,occupied))*100), '#2867c3', 'Ventilators', `${ventCount}`, 'ventilated')}
          ${renderRing(Math.round((o2Count/Math.max(1,occupied))*100), '#39bbea', 'Oxygen Support', `${o2Count}`, 'incl. vent')}
          ${renderRing(95, '#0f766e', 'Devices Online', '19/20', '1 warning')}
          ${renderRing(82, '#d97706', 'Avg Response', '01:32', 'target < 02:00')}
          ${renderRing(100, '#2867c3', 'Monitored', `${occupied}/${occupied}`, 'live sensors')}
        </div>

        <div class="dash-grid-3">
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">Patients needing attention</div>
                <div class="card-subtitle">Auto-ordered live by patient severity & status</div>
              </div>
              <span class="badge badge-critical">${state.patients.filter(p => getPatientPriorityInfo(p).level !== 'STABLE').length} flagged</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:10px">
              ${state.patients.slice().sort((a, b) => getPatientPriorityInfo(b).score - getPatientPriorityInfo(a).score).map(p => {
                const info = getPatientPriorityInfo(p);
                const cls = info.cls;
                const dotColor = cls === 'critical' ? 'var(--critical-text)' : cls === 'watch' ? 'var(--watch-text)' : 'var(--stable-text)';
                return `
                  <div class="clickable-row" data-open-patient="${p.id}" style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;background:#ffffff;border:1px solid var(--border);border-radius:14px;cursor:pointer">
                    <div style="display:flex;align-items:center;gap:12px;min-width:0">
                      <span class="bed-badge ${cls}">${p.bed}</span>
                      <div style="min-width:0">
                        <div style="font-weight:700;font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.code} ${escapeHtml(p.name)}</div>
                        <div style="font-size:12px;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(info.reason)}</div>
                      </div>
                    </div>
                    <div style="font-weight:800;font-size:12px;color:${dotColor};white-space:nowrap;flex-shrink:0">● ${info.level}</div>
                  </div>`;
              }).join('')}
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <div class="card-title">${isNurse ? 'Alerts to acknowledge' : 'Recent alerts'}</div>
              <button class="btn-outline btn-sm" data-nav="alerts">All (${state.alerts.length})</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:12px">
              ${activeAlerts.slice(0, 4).map(a => `
                <div style="display:flex;align-items:flex-start;gap:12px;padding-bottom:10px;border-bottom:1px dashed var(--border-light)">
                  <div class="icon-box ${getStatusClass(a.severity)}" style="width:36px;height:36px;border-radius:10px">${ICONS.alerts}</div>
                  <div style="flex:1;min-width:0">
                    <div style="font-weight:700;font-size:13.5px">${a.bed} — ${escapeHtml(a.title)}</div>
                    <div style="font-size:12px;color:var(--text-muted);margin:2px 0 6px">${escapeHtml(a.detail)} · ${a.time}</div>
                    <span class="badge badge-${getStatusClass(a.severity)}">${a.severity}</span>
                  </div>
                </div>`).join('') || `<div style="color:var(--stable-text);font-weight:600;padding:12px 0">All alerts resolved.</div>`}
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <div class="card-title">${isNurse ? 'Tasks due now' : 'Tasks for today'}</div>
              <button class="btn-outline btn-sm" data-nav="calendar">Calendar</button>
            </div>
            <div>
              ${todayTasks.map(t => `
                <div class="task-item ${t.done ? 'done' : ''}" data-toggle-task="${t.id}">
                  <span class="task-circle">${t.done ? ICONS.check : ''}</span>
                  <div>
                    <div class="task-title" style="font-weight:600;font-size:13.5px">${escapeHtml(t.title)}</div>
                    <div style="font-size:12px;color:var(--text-muted)">${t.time}</div>
                  </div>
                </div>`).join('')}
            </div>
          </div>
        </div>

        <div class="grid-2">
          <div class="card">
            <div class="card-header">
              <div class="card-title">Room & device status</div>
              <span class="badge badge-stable">95% availability</span>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:12px;margin-bottom:14px">
              <div class="kv-item"><div class="kv-label">Temperature</div><div class="kv-val">22°C</div></div>
              <div class="kv-item"><div class="kv-label">Humidity</div><div class="kv-val">45%</div></div>
              <div class="kv-item"><div class="kv-label">Air Quality</div><div class="kv-val" style="color:var(--stable-text)">Good</div></div>
              <div class="kv-item"><div class="kv-label">Network</div><div class="kv-val" style="color:var(--stable-text)">Online</div></div>
              <div class="kv-item"><div class="kv-label">Devices</div><div class="kv-val" style="color:var(--royal)">19 Online</div></div>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:95%;background:var(--stable-text)"></div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <div class="card-title">Active alerts by severity</div>
              <span class="card-subtitle">${state.alerts.length} total today</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:12px">
              <div>
                <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;margin-bottom:5px"><span>Critical</span><span>${critAlerts}</span></div>
                <div class="progress-track"><div class="progress-fill" style="width:${Math.min(100, critAlerts*30)}%;background:var(--critical-text)"></div></div>
              </div>
              <div>
                <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;margin-bottom:5px"><span>Watch / Medium</span><span>${watchAlerts}</span></div>
                <div class="progress-track"><div class="progress-fill" style="width:${Math.min(100, watchAlerts*30)}%;background:var(--watch-text)"></div></div>
              </div>
              <div>
                <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;margin-bottom:5px"><span>Resolved</span><span>${resolvedAlerts}</span></div>
                <div class="progress-track"><div class="progress-fill" style="width:${Math.min(100, resolvedAlerts*30)}%;background:var(--stable-text)"></div></div>
              </div>
            </div>
          </div>
        </div>`;
    }

    /* ================= 2. PATIENTS ================= */
    function renderPatients() {
      const isNurse = state.user.role === 'Nurse';
      const q = state.patientsSearch.trim().toLowerCase();
      const filtered = state.patients.filter(p => {
        const matchStatus = state.patientsFilter === 'All' || p.status === state.patientsFilter;
        const matchQ = !q || p.name.toLowerCase().includes(q) || p.bed.includes(q) || p.diagnosis.toLowerCase().includes(q);
        return matchStatus && matchQ;
      });

      return `
        <div class="filter-bar">
          <div class="search-box">
            ${ICONS.search}
            <input type="text" id="patients-search-input" value="${escapeHtml(state.patientsSearch)}" placeholder="${isNurse ? 'Search assigned bed or patient...' : 'Search bed no., patient name, or diagnosis...'}" />
          </div>
          ${['All', 'Stable', 'Watch', 'Critical'].map(f => `
            <button class="pill-btn ${state.patientsFilter === f ? 'active' : ''}" data-pfilter="${f}">${f}</button>`).join('')}
          <div style="display:flex;border:1.5px solid var(--royal);border-radius:999px;overflow:hidden;background:#fff">
            <button style="padding:7px 14px;font-size:12.5px;font-weight:600;background:${state.patientsViewMode==='cards'?'var(--navy)':'transparent'};color:${state.patientsViewMode==='cards'?'#fff':'var(--royal)'}" data-pview="cards">Cards</button>
            <button style="padding:7px 14px;font-size:12.5px;font-weight:600;background:${state.patientsViewMode==='list'?'var(--navy)':'transparent'};color:${state.patientsViewMode==='list'?'#fff':'var(--royal)'}" data-pview="list">List</button>
          </div>
          ${!isNurse ? `<button class="btn-primary btn-sm" id="admit-patient-btn">+ Admit Patient</button>` : ''}
        </div>

        ${state.patientsViewMode === 'cards' ? `
          <div class="grid-3">
            ${filtered.map(p => {
              const cls = getStatusClass(p.status);
              const sparkColor = cls === 'critical' ? '#a32130' : cls === 'watch' ? '#d97706' : '#2867c3';
              return `
                <div class="patient-card">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
                    <div style="display:flex;align-items:center;gap:12px">
                      <span class="bed-badge ${cls}">${p.bed}</span>
                      <div>
                        <div style="font-weight:700;font-size:16px">${escapeHtml(p.name)}</div>
                        <div style="font-size:12px;color:var(--text-muted)">Bed ${p.bed} · ${escapeHtml(p.diagnosis)}</div>
                      </div>
                    </div>
                    <span class="badge badge-${cls}">${p.status}</span>
                  </div>
                  <div class="vital-mini-grid">
                    <div class="vital-box"><div class="vital-box-label">HR</div><div class="vital-box-val">${p.vitals.hr} <span>bpm</span></div></div>
                    <div class="vital-box"><div class="vital-box-label">SpO2</div><div class="vital-box-val">${p.vitals.spo2}<span>%</span></div></div>
                    <div class="vital-box"><div class="vital-box-label">Temp</div><div class="vital-box-val">${p.vitals.temp}<span>°C</span></div></div>
                  </div>
                  <div style="padding:4px 0">${renderSparkline(p.trends.hr, sparkColor, 260, 40, false)}</div>
                  <div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;color:var(--text-muted)">
                    <span>Last update: ${p.lastUpdate}</span>
                    ${isNurse ? `<span class="badge badge-info">Assigned to you</span>` : `<span>Day ${p.dayInIcu} in ICU</span>`}
                  </div>
                  <div style="display:flex;flex-direction:column;gap:8px">
                    <button class="btn-primary btn-full" data-open-patient="${p.id}">View history & labs</button>
                    ${isNurse ? `<button class="btn-outline btn-full" data-nurse-record="${p.id}">Record vitals</button>` : ''}
                  </div>
                </div>`;
            }).join('')}
          </div>` : `
          <div class="card card-white">
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Bed</th><th>Patient</th><th>Status</th><th>HR</th><th>SpO2</th><th>RR</th><th>BP</th><th>Temp</th><th>GCS</th><th>SpO2 Trend</th><th>Support</th>
                  </tr>
                </thead>
                <tbody>
                  ${filtered.map(p => {
                    const cls = getStatusClass(p.status);
                    const sparkColor = cls === 'critical' ? '#a32130' : cls === 'watch' ? '#d97706' : '#2867c3';
                    return `
                      <tr class="clickable-row" data-open-patient="${p.id}">
                        <td style="font-weight:700">B-${p.bed}</td>
                        <td>
                          <div style="font-weight:700">${escapeHtml(p.name)}</div>
                          <div style="font-size:11.5px;color:var(--text-muted)">${p.code} · ${escapeHtml(p.history.personal.age)} · ${escapeHtml(p.diagnosis)}</div>
                        </td>
                        <td><span class="badge badge-${cls}">${p.status}</span></td>
                        <td style="font-weight:700;color:${p.vitals.hr>100?'var(--critical-text)':'inherit'}">${p.vitals.hr}</td>
                        <td style="font-weight:700;color:${p.vitals.spo2<94?'var(--critical-text)':'inherit'}">${p.vitals.spo2}%</td>
                        <td>${p.vitals.rr}</td>
                        <td>${p.vitals.sbp}/${p.vitals.dbp}</td>
                        <td style="color:${p.vitals.temp>=38?'var(--watch-text)':'inherit'};font-weight:600">${p.vitals.temp}°</td>
                        <td>${p.vitals.gcs}/15</td>
                        <td>${renderSparkline(p.trends.spo2, sparkColor, 76, 26, true)}</td>
                        <td>${p.support.length ? p.support.map(s => `<span class="badge badge-info" style="margin-right:4px">${s}</span>`).join('') : '—'}</td>
                      </tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>`}
      `;
    }

    /* ================= 3. PATIENT DETAIL (Overview + History + Labs + FAST HUGS) ================= */
    function renderPatientDetail() {
      const p = state.patients.find(x => x.id === state.selectedPatientId) || state.patients[0];
      const isNurse = state.user.role === 'Nurse';
      const cls = getStatusClass(p.status);

      return `
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:16px">
          <button class="btn-outline btn-sm" data-nav="patients">‹ ${isNurse ? 'My patients' : 'Patients'}</button>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            ${!isNurse ? `<button class="btn-outline btn-sm" data-open-report="${p.id}">Open Clinical Report</button>` : ''}
            <button class="btn-primary btn-sm" data-nav="monitoring">Live Monitor</button>
          </div>
        </div>

        <div class="card card-white" style="margin-bottom:18px">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px">
            <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
              <span class="bed-badge ${cls}" style="width:54px;height:54px;font-size:20px">${p.bed}</span>
              <div>
                <div style="font-size:22px;font-weight:800">${escapeHtml(p.name)}</div>
                <div style="display:flex;gap:18px;flex-wrap:wrap;font-size:13px;color:var(--text-secondary);margin-top:4px">
                  <span><strong>ID:</strong> ${p.code}</span>
                  <span><strong>Age/Sex:</strong> ${escapeHtml(p.history.personal.age)} / ${escapeHtml(p.history.personal.sex)}</span>
                  <span><strong>Diagnosis:</strong> ${escapeHtml(p.diagnosis)}</span>
                  <span><strong>Doctor:</strong> ${escapeHtml(p.doctor)}</span>
                  <span><strong>Day in ICU:</strong> ${p.dayInIcu}</span>
                </div>
              </div>
            </div>
            <span class="badge badge-${cls}" style="font-size:13.5px;padding:7px 16px">${p.status}</span>
          </div>
        </div>

        <div class="subtabs">
          <button class="subtab-btn ${state.patientDetailTab==='overview'?'active':''}" data-ptab="overview">Vitals & Timeline</button>
          <button class="subtab-btn ${state.patientDetailTab==='history'?'active':''}" data-ptab="history">Medical History (5 Parts)</button>
          <button class="subtab-btn ${state.patientDetailTab==='labs'?'active':''}" data-ptab="labs">Labs (CBC · KFT · LFT · ABG)</button>
          <button class="subtab-btn ${state.patientDetailTab==='fasthugs'?'active':''}" data-ptab="fasthugs">FAST HUGS BID</button>
        </div>

        ${state.patientDetailTab === 'overview' ? renderPatientOverviewTab(p, isNurse) : ''}
        ${state.patientDetailTab === 'history' ? renderPatientHistoryTab(p, isNurse) : ''}
        ${state.patientDetailTab === 'labs' ? renderPatientLabsTab(p, isNurse) : ''}
        ${state.patientDetailTab === 'fasthugs' ? renderFastHugsPanel(p) : ''}
      `;
    }

    function renderPatientOverviewTab(p, isNurse) {
      return `
        <div class="vitals-8-grid">
          <div class="vital-detail-card ${p.vitals.hr > 100 ? 'warn' : ''}">
            <div><div class="kv-label">Heart Rate</div><div class="vital-detail-num">${p.vitals.hr} <span style="font-size:13px;font-weight:500">BPM</span></div></div>
            ${renderSparkline(p.trends.hr, '#0f766e', 70, 30, true)}
          </div>
          <div class="vital-detail-card ${p.vitals.spo2 < 94 ? 'warn' : ''}">
            <div><div class="kv-label">SpO2</div><div class="vital-detail-num">${p.vitals.spo2}<span style="font-size:13px;font-weight:500">%</span></div></div>
            ${renderSparkline(p.trends.spo2, '#d97706', 70, 30, true)}
          </div>
          <div class="vital-detail-card ${p.vitals.rr > 22 ? 'warn' : ''}">
            <div><div class="kv-label">Resp. Rate</div><div class="vital-detail-num">${p.vitals.rr} <span style="font-size:13px;font-weight:500">/min</span></div></div>
            ${renderSparkline([18, 19, 20, p.vitals.rr], '#2867c3', 70, 30, true)}
          </div>
          <div class="vital-detail-card ${p.vitals.sbp < 95 ? 'danger' : ''}">
            <div><div class="kv-label">Blood Pressure</div><div class="vital-detail-num">${p.vitals.sbp}/${p.vitals.dbp}</div></div>
            <span style="font-size:11.5px;color:var(--text-muted)">mmHg</span>
          </div>
          <div class="vital-detail-card ${p.vitals.map < 68 ? 'warn' : ''}">
            <div><div class="kv-label">MAP</div><div class="vital-detail-num">${p.vitals.map} <span style="font-size:13px;font-weight:500">mmHg</span></div></div>
          </div>
          <div class="vital-detail-card ${p.vitals.temp >= 38 ? 'warn' : ''}">
            <div><div class="kv-label">Temperature</div><div class="vital-detail-num">${p.vitals.temp} <span style="font-size:13px;font-weight:500">°C</span></div></div>
            ${renderSparkline(p.trends.temp, '#d97706', 70, 30, true)}
          </div>
          <div class="vital-detail-card ${p.vitals.gcs < 13 ? 'warn' : ''}">
            <div><div class="kv-label">GCS</div><div class="vital-detail-num">${p.vitals.gcs}<span style="font-size:13px;font-weight:500">/15</span></div></div>
          </div>
          <div class="vital-detail-card ${p.vitals.pain >= 6 ? 'danger' : ''}">
            <div><div class="kv-label">Pain Score</div><div class="vital-detail-num">${p.vitals.pain}<span style="font-size:13px;font-weight:500">/10</span></div></div>
          </div>
        </div>

        <div class="ecg-box-light" style="margin-bottom:18px;width:100%">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
            <span style="font-size:14px;font-weight:700;color:var(--navy)">ECG · LEAD II</span>
            <span style="font-size:13.5px;font-weight:700;color:var(--stable-text)">● ${p.vitals.hr} BPM · Sinus rhythm (live)</span>
          </div>
          <canvas class="ecg-canvas" data-ecg-hr="${p.vitals.hr}" data-ecg-theme="light" height="150"></canvas>
        </div>

        <div class="${isNurse ? 'grid-2' : ''}">
          <div class="card card-white">
            <div class="card-header">
              <div class="card-title">Clinical Event Timeline</div>
              ${isNurse ? `<span class="badge badge-info">View only</span>` : ''}
            </div>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Time</th><th>Event</th><th>Details</th><th>Status</th></tr></thead>
                <tbody>
                  ${p.timeline.map(ev => `
                    <tr>
                      <td style="white-space:nowrap;color:var(--text-muted)">${escapeHtml(ev.time)}</td>
                      <td style="font-weight:700">${escapeHtml(ev.event)}</td>
                      <td>${escapeHtml(ev.details)}</td>
                      <td><span class="badge badge-${getStatusClass(ev.status)}">${escapeHtml(ev.status)}</span></td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>

          ${isNurse ? `
            <div class="card card-white">
              <div class="card-title" style="margin-bottom:12px">Add nursing note</div>
              <textarea id="nurse-note-input" class="form-textarea" rows="5" placeholder="Write an observation for Bed ${p.bed}..."></textarea>
              <label style="display:flex;align-items:center;gap:8px;margin:12px 0;font-size:13px;color:var(--text-secondary)">
                <input type="checkbox" id="nurse-note-visible" checked /> Visible to the doctor
              </label>
              <button class="btn-primary btn-full" id="save-nurse-note-btn">Save note</button>
            </div>` : ''}
        </div>`;
    }

    function renderPatientHistoryTab(p, isNurse) {
      const h = p.history;
      return `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:10px">
          <div style="font-size:14px;color:var(--text-secondary)">Structured clinical admission history (included automatically in patient reports).</div>
          ${!isNurse ? `<button class="btn-primary btn-sm" id="edit-history-btn">Edit Medical History</button>` : `<span class="badge badge-info">View only (Doctor edits)</span>`}
        </div>

        <div class="history-section-card">
          <div class="history-section-title"><span class="num-pill">1</span> Personal History</div>
          <div class="kv-grid">
            <div class="kv-item"><div class="kv-label">Name</div><div class="kv-val">${escapeHtml(h.personal.name)}</div></div>
            <div class="kv-item"><div class="kv-label">Age</div><div class="kv-val">${escapeHtml(h.personal.age)}</div></div>
            <div class="kv-item"><div class="kv-label">Sex</div><div class="kv-val">${escapeHtml(h.personal.sex)}</div></div>
            <div class="kv-item"><div class="kv-label">Occupation</div><div class="kv-val">${escapeHtml(h.personal.occupation)}</div></div>
            <div class="kv-item" style="grid-column:span 2"><div class="kv-label">Special habit of medical importance</div><div class="kv-val">${escapeHtml(h.personal.specialHabits)}</div></div>
          </div>
        </div>

        <div class="history-section-card">
          <div class="history-section-title"><span class="num-pill">2</span> Chief Complaint & Duration</div>
          <div class="kv-grid">
            <div class="kv-item" style="grid-column:span 2"><div class="kv-label">Complaint</div><div class="kv-val">${escapeHtml(h.complaint)}</div></div>
            <div class="kv-item"><div class="kv-label">Duration</div><div class="kv-val">${escapeHtml(h.duration)}</div></div>
          </div>
        </div>

        <div class="history-section-card">
          <div class="history-section-title"><span class="num-pill">3</span> History of Present Illness (HPI)</div>
          <p style="font-size:14px;color:var(--text);line-height:1.6">${escapeHtml(h.hpi)}</p>
        </div>

        <div class="history-section-card">
          <div class="history-section-title"><span class="num-pill">4</span> Past History</div>
          <div class="kv-grid">
            <div class="kv-item"><div class="kv-label">Operations</div><div class="kv-val">${escapeHtml(h.past.operations)}</div></div>
            <div class="kv-item"><div class="kv-label">Chronic Diseases</div><div class="kv-val">${escapeHtml(h.past.diseases)}</div></div>
            <div class="kv-item"><div class="kv-label">Prior Medications</div><div class="kv-val">${escapeHtml(h.past.medications)}</div></div>
          </div>
        </div>

        <div class="history-section-card">
          <div class="history-section-title"><span class="num-pill">5</span> Family History (if relevant)</div>
          <p style="font-size:14px;color:var(--text);line-height:1.6">${escapeHtml(h.family)}</p>
        </div>`;
    }

    function renderPatientLabsTab(p, isNurse) {
      const l = p.labs;
      const labRow = (name, val, unit, low, high) => {
        const f = getLabFlag(val, low, high);
        return `
          <div class="lab-row">
            <div>
              <div style="font-weight:600">${name}</div>
              <div class="lab-ref">Ref: ${low}–${high} ${unit}</div>
            </div>
            <div style="text-align:right">
              <span class="lab-val ${f.cls}">${val} ${unit}</span>
              ${f.cls !== 'normal' ? `<span class="badge badge-${f.cls==='high'?'critical':'watch'}" style="margin-left:6px;font-size:10.5px;padding:2px 8px">${f.label}</span>` : ''}
            </div>
          </div>`;
      };

      return `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:10px">
          <div style="font-size:13.5px;color:var(--text-secondary)">Last updated: <strong>${escapeHtml(l.updatedAt)}</strong></div>
          ${!isNurse ? `<button class="btn-primary btn-sm" id="edit-labs-btn">Update Lab Results</button>` : ''}
        </div>

        <div class="labs-grid">
          <div class="lab-panel">
            <div class="history-section-title" style="margin-bottom:8px">CBC (Complete Blood Count)</div>
            ${labRow('WBC', l.cbc.wbc, '×10³/µL', 4.0, 11.0)}
            ${labRow('RBC', l.cbc.rbc, '×10⁶/µL', 4.2, 5.8)}
            ${labRow('Hemoglobin (Hb)', l.cbc.hb, 'g/dL', 12.0, 16.5)}
            ${labRow('Hematocrit (Hct)', l.cbc.hct, '%', 36, 48)}
            ${labRow('Platelets', l.cbc.plt, '×10³/µL', 150, 450)}
          </div>

          <div class="lab-panel">
            <div class="history-section-title" style="margin-bottom:8px">Kidney Function Test (KFT) & CRP</div>
            ${labRow('Serum Creatinine', l.kft.creatinine, 'mg/dL', 0.6, 1.3)}
            ${labRow('Blood Urea (BUN)', l.kft.urea, 'mg/dL', 15, 45)}
            ${labRow('eGFR', l.kft.egfr, 'mL/min', 60, 120)}
            ${labRow('CRP (C-Reactive Protein)', l.crp, 'mg/L', 0, 10)}
          </div>

          <div class="lab-panel">
            <div class="history-section-title" style="margin-bottom:8px">Liver Function Test (LFT)</div>
            ${labRow('ALT (SGPT)', l.lft.alt, 'U/L', 7, 56)}
            ${labRow('AST (SGOT)', l.lft.ast, 'U/L', 10, 40)}
            ${labRow('Total Bilirubin', l.lft.bilirubin, 'mg/dL', 0.1, 1.2)}
            ${labRow('Serum Albumin', l.lft.albumin, 'g/dL', 3.5, 5.0)}
            ${labRow('Alkaline Phosphatase (ALP)', l.lft.alp, 'U/L', 44, 147)}
          </div>

          <div class="lab-panel">
            <div class="history-section-title" style="margin-bottom:8px">Electrolytes (Na · K · Ca) & ABG</div>
            ${labRow('Sodium (Na+)', l.electrolytes.na, 'mEq/L', 135, 145)}
            ${labRow('Potassium (K+)', l.electrolytes.k, 'mEq/L', 3.5, 5.1)}
            ${labRow('Calcium (Ca2+)', l.electrolytes.ca, 'mg/dL', 8.5, 10.5)}
            <div style="border-top:2px solid var(--border);margin:8px 0;padding-top:8px;font-size:12px;font-weight:700;color:var(--navy)">ABG (Arterial Blood Gas)</div>
            ${labRow('pH', l.abg.ph, '', 7.35, 7.45)}
            ${labRow('PaCO2', l.abg.paco2, 'mmHg', 35, 45)}
            ${labRow('PaO2', l.abg.pao2, 'mmHg', 80, 100)}
            ${labRow('HCO3-', l.abg.hco3, 'mEq/L', 22, 26)}
            ${labRow('Lactate', l.abg.lactate, 'mmol/L', 0.5, 2.0)}
          </div>
        </div>`;
    }

    function renderFastHugsPanel(p) {
      const doneCount = FAST_HUGS_ITEMS.filter(item => p.fastHugs[item.key]?.done).length;
      const pct = Math.round((doneCount / FAST_HUGS_ITEMS.length) * 100);
      return `
        <div class="card card-white" style="margin-bottom:16px">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:10px">
            <div>
              <div class="card-title">FAST HUGS BID — Management of Critically Ill Patient</div>
              <div class="card-subtitle">Bed ${p.bed} · ${escapeHtml(p.name)} · Daily ICU checklist</div>
            </div>
            <div style="display:flex;align-items:center;gap:10px">
              <span class="badge ${doneCount===11?'badge-stable':'badge-info'}">${doneCount} / 11 Completed (${pct}%)</span>
              <button class="btn-outline btn-sm" data-reset-fasthugs="${p.id}">Reset Shift</button>
            </div>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%;background:${doneCount===11?'var(--stable-text)':'var(--cyan)'}"></div>
          </div>
        </div>

        <div class="fasthugs-list">
          ${FAST_HUGS_ITEMS.map(item => {
            const entry = p.fastHugs[item.key] || { done: false, note: '' };
            return `
              <div class="fasthugs-item ${entry.done ? 'done' : ''}">
                <div class="fasthugs-top">
                  <span class="fh-letter">${item.letter || item.key}</span>
                  <div style="flex:1">
                    <div style="font-weight:700;font-size:14.5px">${item.title}</div>
                    <div style="font-size:12px;color:var(--text-muted)">${item.desc}</div>
                  </div>
                  <label class="switch" title="Mark completed">
                    <input type="checkbox" data-fh-toggle="${p.id}:${item.key}" ${entry.done ? 'checked' : ''} />
                    <span class="slider"></span>
                  </label>
                </div>
                <input class="form-input" style="padding:8px 11px;font-size:13px" type="text" data-fh-note="${p.id}:${item.key}" value="${escapeHtml(entry.note)}" placeholder="Add clinical note for ${item.title}..." />
              </div>`;
          }).join('')}
        </div>`;
    }

    /* ================= 4. MONITORING (Figma Page 18 & 35 + FAST HUGS BID) ================= */
    function renderMonitoring() {
      const isNurse = state.user.role === 'Nurse';
      const fhPatient = state.patients.find(x => x.id === state.monitoringFastHugsPatientId) || state.patients[0];

      return `
        <div class="subtabs">
          <button class="subtab-btn ${state.monitoringSubTab==='vitals'?'active':''}" data-mtab="vitals">Live Bed Vitals & ECG</button>
          <button class="subtab-btn ${state.monitoringSubTab==='fasthugs'?'active':''}" data-mtab="fasthugs">FAST HUGS BID Checklist</button>
        </div>

        ${state.monitoringSubTab === 'vitals' ? `
          <div class="card card-white" style="margin-bottom:18px;padding:14px 20px">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px">
              <strong style="font-size:14px">${isNurse ? 'Assigned beds' : 'Show / hide beds'}</strong>
              <div style="display:flex;align-items:center;gap:20px;flex-wrap:wrap">
                ${state.patients.map(p => `
                  <label style="display:inline-flex;align-items:center;gap:8px;font-size:13.5px;font-weight:600;cursor:pointer">
                    <span class="switch">
                      <input type="checkbox" data-bed-vis="${p.id}" ${p.visibleInMonitoring ? 'checked' : ''}/>
                      <span class="slider"></span>
                    </span>
                    Bed ${p.bed}
                  </label>`).join('')}
              </div>
            </div>
          </div>

          <div class="grid-3" style="margin-bottom:18px">
            ${state.patients.filter(p => p.visibleInMonitoring).map(p => {
              const cls = getStatusClass(p.status);
              const sparkColor = cls === 'critical' ? '#a32130' : cls === 'watch' ? '#d97706' : '#2867c3';
              return `
                <div class="patient-card">
                  <div style="display:flex;align-items:center;justify-content:space-between">
                    <div style="display:flex;align-items:center;gap:10px">
                      <span class="bed-badge ${cls}">${p.bed}</span>
                      <div>
                        <div style="font-weight:700;font-size:15.5px">${escapeHtml(p.name)}</div>
                        <div style="font-size:11.5px;color:var(--stable-text);font-weight:600">● Live</div>
                      </div>
                    </div>
                    <span class="badge badge-${cls}">${p.status}</span>
                  </div>

                  <div class="vital-mini-grid cols-2">
                    <div class="vital-box"><div class="vital-box-label">HR</div><div class="vital-box-val">${p.vitals.hr} <span>bpm</span></div></div>
                    <div class="vital-box"><div class="vital-box-label">SpO2</div><div class="vital-box-val">${p.vitals.spo2} <span>%</span></div></div>
                    <div class="vital-box"><div class="vital-box-label">Temp</div><div class="vital-box-val">${p.vitals.temp} <span>°C</span></div></div>
                    <div class="vital-box"><div class="vital-box-label">Resp</div><div class="vital-box-val">${p.vitals.rr} <span>/min</span></div></div>
                  </div>

                  <div class="ecg-box">
                    <div class="ecg-label"><span>ECG · Lead II</span><span>${p.vitals.hr} bpm</span></div>
                    <canvas class="ecg-canvas" data-ecg-hr="${p.vitals.hr}" data-ecg-theme="dark" height="68"></canvas>
                  </div>

                  <div class="vital-box">
                    <div class="vital-box-label" style="margin-bottom:6px">HR trend</div>
                    ${renderSparkline(p.trends.hr, sparkColor, 240, 34, false)}
                  </div>

                  <button class="${isNurse ? 'btn-primary' : 'btn-outline'} btn-full" ${isNurse ? `data-nurse-record="${p.id}"` : `data-open-patient="${p.id}"`}>
                    ${isNurse ? 'Record vitals' : 'Open patient'}
                  </button>
                </div>`;
            }).join('')}
          </div>

          ${isNurse ? `
            <div class="card card-white">
              <div class="card-title" style="margin-bottom:14px">Record vitals / observation</div>
              <form id="nurse-vitals-form">
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-bottom:12px">
                  <div>
                    <label class="form-label">Patient / Bed</label>
                    <select class="form-select" id="nv-patient">
                      ${state.patients.map(p => `<option value="${p.id}" ${p.id===state.selectedPatientId?'selected':''}>Bed ${p.bed} · ${escapeHtml(p.name)}</option>`).join('')}
                    </select>
                  </div>
                  <div><label class="form-label">Heart rate (bpm)</label><input class="form-input" id="nv-hr" type="number" value="80" required/></div>
                  <div><label class="form-label">SpO2 (%)</label><input class="form-input" id="nv-spo2" type="number" value="98" required/></div>
                  <div><label class="form-label">Temp (°C)</label><input class="form-input" id="nv-temp" type="number" step="0.1" value="36.8" required/></div>
                  <div><label class="form-label">Resp (/min)</label><input class="form-input" id="nv-rr" type="number" value="17" required/></div>
                </div>
                <div style="display:flex;gap:12px;flex-wrap:wrap">
                  <input class="form-input" id="nv-note" style="flex:1;min-width:220px" placeholder="Observation note (optional)"/>
                  <button type="submit" class="btn-primary">Save observation</button>
                </div>
              </form>
            </div>` : ''}
        ` : `
          <div class="filter-bar">
            ${state.patients.map(p => `
              <button class="pill-btn ${state.monitoringFastHugsPatientId===p.id?'active':''}" data-fh-patient="${p.id}">Bed ${p.bed} · ${escapeHtml(p.name)}</button>`).join('')}
          </div>
          ${renderFastHugsPanel(fhPatient)}
        `}`;
    }

    /* ================= 5. ALERTS (Figma Page 19 & 36) ================= */
    function renderAlerts() {
      const isNurse = state.user.role === 'Nurse';
      const crit = state.alerts.filter(a => a.severity === 'Critical' && a.status === 'Active').length;
      const watch = state.alerts.filter(a => a.severity === 'Watch' && a.status === 'Active').length;
      const res = state.alerts.filter(a => a.status === 'Resolved').length;

      const filtered = state.alerts.filter(a => {
        if (state.alertsFilter === 'All') return true;
        if (state.alertsFilter === 'Resolved') return a.status === 'Resolved';
        return a.severity === state.alertsFilter && a.status === 'Active';
      });
      const selectedAlert = state.alerts.find(a => a.id === state.selectedAlertId) || state.alerts[0];

      return `
        <div class="filter-bar">
          <button class="pill-btn ${state.alertsFilter==='All'?'active':''}" data-afilter="All">All ${state.alerts.length}</button>
          <button class="pill-btn ${state.alertsFilter==='Critical'?'active':''}" data-afilter="Critical">Critical ${crit}</button>
          <button class="pill-btn ${state.alertsFilter==='Watch'?'active':''}" data-afilter="Watch">Watch ${watch}</button>
          <button class="pill-btn ${state.alertsFilter==='Resolved'?'active':''}" data-afilter="Resolved">Resolved ${res}</button>
        </div>

        <div class="${isNurse ? 'grid-2' : ''}" style="${isNurse ? 'grid-template-columns:1.55fr 1fr' : ''}">
          <div class="card card-white">
            <div class="table-wrap">
              <table>
                <thead><tr><th>Patient · Bed</th><th>Alert</th><th>Time</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  ${filtered.map(a => {
                    const cls = getStatusClass(a.status === 'Resolved' ? 'Resolved' : a.severity);
                    return `
                      <tr class="${isNurse ? 'clickable-row' : ''}" ${isNurse ? `data-select-alert="${a.id}"` : ''} style="${isNurse && selectedAlert && selectedAlert.id===a.id ? 'background:rgba(213,235,251,0.45)' : ''}">
                        <td>
                          <div style="font-weight:700;color:var(--text)">${escapeHtml(a.patientName)}</div>
                          <div style="font-size:12px;color:var(--text-muted)">${a.bed}</div>
                        </td>
                        <td>
                          <div style="display:flex;align-items:center;gap:12px">
                            <span class="icon-box ${cls}" style="width:36px;height:36px;border-radius:50%">${ICONS.alerts}</span>
                            <div>
                              <div style="font-weight:600">${escapeHtml(a.title)}</div>
                              <div style="font-size:12px;color:var(--text-muted)">${escapeHtml(a.detail)}</div>
                            </div>
                          </div>
                        </td>
                        <td style="white-space:nowrap;color:var(--text-muted)">${a.time}</td>
                        <td><span class="badge badge-${cls}">${a.status === 'Resolved' ? 'Resolved' : a.severity}</span></td>
                        <td>
                          ${a.status === 'Active'
                            ? `<button class="btn-outline btn-sm" data-ack-alert="${a.id}">Acknowledge</button>`
                            : `<span style="font-size:12.5px;color:var(--text-muted)">Closed</span>`}
                        </td>
                      </tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>

          ${isNurse && selectedAlert ? `
            <div class="card card-white">
              <div class="card-title" style="margin-bottom:14px">Escalate to doctor</div>
              <div style="background:var(--critical-bg);border-radius:12px;padding:12px 14px;margin-bottom:14px">
                <div style="font-weight:700;color:var(--text)">${selectedAlert.bed} — ${escapeHtml(selectedAlert.title)}</div>
                <div style="font-size:12px;color:var(--text-secondary);margin:3px 0 6px">${escapeHtml(selectedAlert.detail)} · ${selectedAlert.time}</div>
                <span class="badge badge-${getStatusClass(selectedAlert.severity)}">${selectedAlert.severity}</span>
              </div>
              <div class="form-group">
                <label class="form-label">Notify</label>
                <div style="border:1px solid var(--border);border-radius:12px;padding:10px 12px;display:flex;align-items:center;gap:10px">
                  <div class="icon-box" style="width:34px;height:34px;border-radius:50%">${ICONS.patients}</div>
                  <div>
                    <div style="font-weight:700;font-size:13.5px">Dr. Ahmad abo elil</div>
                    <div style="font-size:11.5px;color:var(--stable-text);font-weight:600">On duty</div>
                  </div>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Message</label>
                <textarea class="form-textarea" id="escalate-msg" rows="4" placeholder="Describe what you observed..."></textarea>
              </div>
              <label style="display:flex;align-items:center;gap:8px;margin-bottom:14px;font-size:13px">
                <input type="checkbox" id="escalate-urgent" /> Mark as urgent
              </label>
              <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px">
                <button class="btn-primary btn-full" id="escalate-send-btn">Escalate to doctor</button>
                <button class="btn-outline btn-full" data-ack-alert="${selectedAlert.id}">Acknowledge only</button>
              </div>
              <div style="border-top:1px solid var(--border-light);padding-top:12px">
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);margin-bottom:6px">Escalation history</div>
                ${state.escalations.map(e => `<div style="font-size:12.5px;color:var(--text-secondary);margin-bottom:4px">${escapeHtml(e.text)}</div>`).join('')}
              </div>
            </div>` : ''}
        </div>`;
    }

    /* ================= 6. CALENDAR (Figma Page 20 & 37) ================= */
    function renderCalendar() {
      const { year, month, selectedDay } = state.calendar;
      const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      const firstDow = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const selDateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(selectedDay).padStart(2,'0')}`;
      const dayTasks = state.tasks.filter(t => t.day === selDateStr);
      const taskDays = new Set(state.tasks.filter(t => t.day.startsWith(`${year}-${String(month+1).padStart(2,'0')}`)).map(t => parseInt(t.day.slice(8), 10)));

      let cells = '';
      for (let i = 0; i < firstDow; i++) cells += `<div></div>`;
      for (let d = 1; d <= daysInMonth; d++) {
        cells += `
          <button class="cal-day ${d === selectedDay ? 'selected' : ''}" data-cal-day="${d}">
            ${d}
            ${taskDays.has(d) ? `<span class="cal-dot"></span>` : ''}
          </button>`;
      }

      return `
        <div class="grid-2" style="grid-template-columns:1.5fr 1fr">
          <div style="display:flex;flex-direction:column;gap:18px">
            <div class="card card-white">
              <div class="card-header">
                <div class="card-title">${monthNames[month]} ${year}</div>
                <div style="display:flex;gap:8px">
                  <button class="btn-outline btn-sm" id="cal-prev">‹</button>
                  <button class="btn-outline btn-sm" id="cal-next">›</button>
                </div>
              </div>
              <div class="cal-grid">
                ${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => `<div class="cal-dow">${d}</div>`).join('')}
                ${cells}
              </div>
            </div>

            <div class="card card-white">
              <div class="card-title" style="margin-bottom:12px">Upcoming reminders</div>
              ${state.tasks.filter(t => t.remind).slice(0, 4).map(t => `
                <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px dashed var(--border-light)">
                  <div style="display:flex;align-items:center;gap:10px">
                    <span class="icon-box" style="width:34px;height:34px;border-radius:50%">${ICONS.alerts}</span>
                    <div>
                      <div style="font-weight:700;font-size:13.5px">${escapeHtml(t.title)}</div>
                      <div style="font-size:12px;color:var(--text-muted)">${t.day} · ${t.time}</div>
                    </div>
                  </div>
                  <span class="badge badge-info">Remind me</span>
                </div>`).join('')}
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:18px">
            <div class="card card-white">
              <div class="card-title" style="margin-bottom:12px">Tasks · ${monthNames[month].slice(0,3)} ${selectedDay}</div>
              ${dayTasks.map(t => `
                <div class="task-item ${t.done ? 'done' : ''}" data-toggle-task="${t.id}">
                  <span class="task-circle">${t.done ? ICONS.check : ''}</span>
                  <div>
                    <div class="task-title" style="font-weight:600;font-size:13.5px">${escapeHtml(t.title)}</div>
                    <div style="font-size:12px;color:var(--text-muted)">${t.time}</div>
                  </div>
                </div>`).join('') || `<div style="font-size:13px;color:var(--text-muted);padding:10px 0">No tasks scheduled for this day.</div>`}
            </div>

            <div class="card card-white">
              <div class="card-title" style="margin-bottom:14px">Add task</div>
              <form id="add-task-form">
                <div class="form-group">
                  <label class="form-label">Task title</label>
                  <input class="form-input" id="task-title-input" required placeholder="e.g. Check vitals – Bed 02" />
                </div>
                <div class="form-group">
                  <label class="form-label">Day</label>
                  <input class="form-input" id="task-day-input" type="date" value="${selDateStr}" required />
                </div>
                <div class="form-group">
                  <label class="form-label">Time</label>
                  <input class="form-input" id="task-time-input" value="11:00 AM" required />
                </div>
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
                  <div>
                    <div style="font-size:13.5px;font-weight:600">Remind me</div>
                    <div style="font-size:11.5px;color:var(--text-muted)">15 minutes before</div>
                  </div>
                  <label class="switch">
                    <input type="checkbox" id="task-remind-input" checked />
                    <span class="slider"></span>
                  </label>
                </div>
                <button type="submit" class="btn-primary btn-full">Add task</button>
              </form>
            </div>
          </div>
        </div>`;
    }

    /* ================= 7. MEDICATIONS (Figma Page 22 & 38) ================= */
    function renderMedications() {
      const isNurse = state.user.role === 'Nurse';
      const q = state.medsSearch.trim().toLowerCase();
      const filtered = state.medications.filter(m => {
        const matchF = state.medsFilter === 'All' || m.status === state.medsFilter;
        const matchQ = !q || m.name.toLowerCase().includes(q) || m.patientName.toLowerCase().includes(q) || m.bed.toLowerCase().includes(q);
        return matchF && matchQ;
      });

      if (isNurse) {
        const selMed = state.medications.find(m => m.id === state.selectedMedId) || state.medications[0];
        return `
          <div class="grid-2" style="grid-template-columns:1.5fr 1fr">
            <div class="card card-white">
              <div class="card-header">
                <div class="card-title">Medication due list</div>
                <div style="display:flex;gap:6px">
                  ${['All','Due','Given'].map(f => `<button class="pill-btn btn-sm ${state.medsFilter===f?'active':''}" data-mfilter="${f}">${f}</button>`).join('')}
                </div>
              </div>
              <div style="display:flex;flex-direction:column;gap:10px">
                ${filtered.map(m => {
                  const isSel = selMed && selMed.id === m.id;
                  return `
                    <div data-select-med="${m.id}" style="cursor:pointer;padding:14px;border-radius:14px;border:1.5px solid ${isSel?'var(--royal)':'var(--border)'};background:${isSel?'rgba(213,235,251,0.38)':'#fff'};display:flex;align-items:center;justify-content:space-between;gap:12px">
                      <div style="display:flex;align-items:center;gap:12px">
                        <span class="icon-box">${ICONS.medications}</span>
                        <div>
                          <div style="font-weight:700;color:var(--text)">${escapeHtml(m.patientName)} <span style="font-weight:500;color:var(--text-muted);font-size:12px">· ${m.bed}</span></div>
                          <div style="font-size:13px;font-weight:600;color:var(--royal);margin-top:2px">${escapeHtml(m.name)}</div>
                          <div style="font-size:12px;color:var(--text-muted)">${escapeHtml(m.route)} · ${escapeHtml(m.dose)}</div>
                        </div>
                      </div>
                      <div style="text-align:right">
                        <div style="font-weight:700;font-size:13px;margin-bottom:5px">${m.time}</div>
                        <span class="badge badge-${getStatusClass(m.status)}">${m.status}</span>
                      </div>
                    </div>`;
                }).join('')}
              </div>
            </div>

            <div class="card card-white">
              <div class="card-title" style="margin-bottom:14px">Administer dose</div>
              ${selMed ? `
                <div style="font-size:12.5px;font-weight:700;color:var(--royal);margin-bottom:6px">1 Scan QR</div>
                <button class="btn-outline btn-full" id="open-qr-modal" style="margin-bottom:16px;border-style:dashed;background:var(--cyan-soft)">${ICONS.qr} Scan the patient wristband</button>

                <div style="font-size:12.5px;font-weight:700;color:var(--royal);margin-bottom:8px">2 Verify patient and dose</div>
                <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px;font-size:13.5px">
                  <div><strong>Patient:</strong> ${escapeHtml(selMed.patientName)} · ${selMed.bed}</div>
                  <div><strong>Medication:</strong> ${escapeHtml(selMed.name)} (${escapeHtml(selMed.route)})</div>
                  <div><strong>Dose:</strong> ${escapeHtml(selMed.dose)}</div>
                  <div><strong>Time:</strong> ${selMed.time}</div>
                </div>

                <div style="font-size:12.5px;font-weight:700;color:var(--royal);margin-bottom:8px">3 Mark as given</div>
                <button class="btn-primary btn-full" data-mark-given="${selMed.id}" ${selMed.status==='Given'?'disabled style="opacity:0.6"':''}>
                  ${selMed.status === 'Given' ? 'Already Marked as Given' : 'Mark dose as given'}
                </button>
              ` : ''}

              <div style="margin-top:18px;padding:14px;border-radius:14px;background:var(--critical-bg);border:1px dashed var(--critical-text)">
                <div style="display:flex;align-items:center;gap:6px;color:var(--critical-text);font-weight:700;font-size:12.5px;margin-bottom:4px">${ICONS.lock} Doctor only</div>
                <div style="font-weight:700;font-size:13.5px">Prescribe / edit medication</div>
                <div style="font-size:12px;color:var(--text-secondary);margin-top:2px">Only doctors can add or change medication orders.</div>
              </div>
            </div>
          </div>`;
      }

      return `
        <div class="filter-bar">
          <div class="search-box">
            ${ICONS.search}
            <input type="text" id="meds-search-input" value="${escapeHtml(state.medsSearch)}" placeholder="Search medication or patient..." />
          </div>
          ${['All','Given','Due','Upcoming'].map(f => `<button class="pill-btn ${state.medsFilter===f?'active':''}" data-mfilter="${f}">${f}</button>`).join('')}
          <button class="btn-primary btn-sm" id="add-med-btn">+ Prescribe Medication</button>
        </div>

        <div>
          ${state.patients.map(p => {
            const pMeds = filtered.filter(m => m.patientId === p.id);
            if (!pMeds.length && (q || state.medsFilter !== 'All')) return '';
            const isOpen = !!(state.expandedMedPatients && state.expandedMedPatients[p.id]);
            const dueCount = pMeds.filter(m => m.status === 'Due').length;
            const cls = getStatusClass(p.status);
            return `
              <div class="med-patient-group ${isOpen ? 'open' : ''}">
                <button type="button" class="med-patient-header" data-toggle-med-patient="${p.id}">
                  <div style="display:flex;align-items:center;gap:12px;min-width:0">
                    <span class="bed-badge ${cls}">${p.bed}</span>
                    <div style="min-width:0">
                      <div style="font-weight:700;font-size:15.5px;color:var(--text)">${escapeHtml(p.name)} <span style="font-weight:500;font-size:12.5px;color:var(--text-muted)">· Bed ${p.bed}</span></div>
                      <div style="font-size:12px;color:var(--text-muted)">${escapeHtml(p.diagnosis)}</div>
                    </div>
                  </div>
                  <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                    <span class="badge badge-info">${pMeds.length} Medication${pMeds.length === 1 ? '' : 's'}</span>
                    ${dueCount ? `<span class="badge badge-watch">${dueCount} Due</span>` : ''}
                    <span class="badge badge-${cls}">${p.status}</span>
                    <span class="med-chevron">${ICONS.chevron}</span>
                  </div>
                </button>
                ${isOpen ? `
                  <div class="med-patient-body">
                    <div class="table-wrap">
                      <table>
                        <thead><tr><th>Medication</th><th>Dose</th><th>Frequency</th><th>Time</th><th>Status</th><th>Action</th></tr></thead>
                        <tbody>
                          ${pMeds.map(m => `
                            <tr>
                              <td>
                                <div style="display:flex;align-items:center;gap:10px">
                                  <span class="icon-box" style="width:36px;height:36px">${ICONS.medications}</span>
                                  <div>
                                    <div style="font-weight:700">${escapeHtml(m.name)}</div>
                                    <div style="font-size:12px;color:var(--text-muted)">${escapeHtml(m.route)}</div>
                                  </div>
                                </div>
                              </td>
                              <td style="font-weight:600">${escapeHtml(m.dose)}</td>
                              <td style="color:var(--text-secondary)">${escapeHtml(m.freq || 'Scheduled')}</td>
                              <td>${m.time}</td>
                              <td><span class="badge badge-${getStatusClass(m.status)}">${m.status}</span></td>
                              <td>
                                ${m.status !== 'Given'
                                  ? `<button class="btn-outline btn-sm" data-mark-given="${m.id}">Mark Given</button>`
                                  : `<span style="font-size:12px;color:var(--stable-text);font-weight:600">Completed</span>`}
                              </td>
                            </tr>`).join('') || `<tr><td colspan="6" style="color:var(--text-muted)">No medications matching this filter.</td></tr>`}
                        </tbody>
                      </table>
                    </div>
                  </div>` : ''}
              </div>`;
          }).join('')}
        </div>`;
    }

    /* ================= 8. REPORTS (Figma Page 23, 24, 27, 28 + History, Last Meds, Labs!) ================= */
    function renderReportsList() {
      return `
        <div class="grid-3" style="margin-bottom:20px">
          ${state.patients.map(p => {
            const cls = getStatusClass(p.status);
            const sparkColor = cls === 'critical' ? '#a32130' : cls === 'watch' ? '#d97706' : '#2867c3';
            const boxBg = cls === 'critical' ? 'var(--critical-bg)' : cls === 'watch' ? 'var(--watch-bg)' : 'var(--cyan-soft)';
            return `
              <div class="patient-card">
                <div style="display:flex;align-items:center;justify-content:space-between">
                  <div style="display:flex;align-items:center;gap:10px">
                    <span class="bed-badge ${cls}">${p.bed}</span>
                    <div>
                      <div style="font-weight:700;font-size:15.5px">${escapeHtml(p.name)}</div>
                      <div style="font-size:12px;color:var(--text-muted)">Bed ${p.bed}</div>
                    </div>
                  </div>
                  <span class="badge badge-${cls}">${p.status}</span>
                </div>
                <div class="vital-mini-grid">
                  <div class="vital-box"><div class="vital-box-label">Avg HR</div><div class="vital-box-val">${p.vitals.hr}</div></div>
                  <div class="vital-box"><div class="vital-box-label">Avg SpO2</div><div class="vital-box-val">${p.vitals.spo2}%</div></div>
                  <div class="vital-box"><div class="vital-box-label">Avg Temp</div><div class="vital-box-val">${p.vitals.temp}°C</div></div>
                </div>
                <div style="background:${boxBg};border-radius:14px;padding:12px">
                  <div style="font-weight:700;font-size:14px;color:${sparkColor};margin-bottom:2px">Report on ${p.code}</div>
                  <div style="font-size:11.5px;color:var(--text-secondary);margin-bottom:8px">Includes History, Last Medications & Labs</div>
                  ${renderSparkline(p.trends.hr, sparkColor, 220, 32, false)}
                </div>
                <button class="btn-primary btn-full" data-open-report="${p.id}">View full report</button>
              </div>`;
          }).join('')}
        </div>

        <div class="card card-white">
          <div class="card-title" style="margin-bottom:14px">Recent reports</div>
          ${state.patients.map(p => `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px dashed var(--border-light);flex-wrap:wrap;gap:10px">
              <div style="display:flex;align-items:center;gap:12px">
                <span class="icon-box">${ICONS.reports}</span>
                <div>
                  <div style="font-weight:700">Report on ${p.code} · ${escapeHtml(p.name)}</div>
                  <div style="font-size:12px;color:var(--text-muted)">Bed ${p.bed} · History, Last Medications & Labs · Dec 08, 2026</div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:12px">
                <span class="badge badge-${getStatusClass(p.status)}">${p.status}</span>
                <button class="btn-outline btn-sm" data-download-report="${p.id}">Download</button>
              </div>
            </div>`).join('')}
        </div>`;
    }

    function renderReportDetail() {
      const p = state.patients.find(x => x.id === state.reportPatientId) || state.patients[0];
      const cls = getStatusClass(p.status);
      const pMeds = state.medications.filter(m => m.patientId === p.id);
      const pAlerts = state.alerts.filter(a => a.patientId === p.id);
      const h = p.history;
      const l = p.labs;
      const doneFH = FAST_HUGS_ITEMS.filter(it => p.fastHugs[it.key]?.done).length;

      return `
        <div class="no-print" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:18px">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <button class="btn-outline btn-sm" id="back-to-reports">‹ Reports</button>
            ${state.patients.map(pt => `
              <button class="pill-btn btn-sm ${pt.id===p.id?'active':''}" data-open-report="${pt.id}">${pt.code}</button>`).join('')}
          </div>
          <div style="display:flex;gap:10px">
            <button class="btn-outline btn-sm" id="print-report-btn">Print</button>
            <button class="btn-primary btn-sm" data-download-report="${p.id}">Download Report</button>
          </div>
        </div>

        <div class="kpi-grid-4">
          <div class="kpi-card"><div><div class="kpi-label">Avg Heart Rate</div><div class="kpi-value">${p.vitals.hr} bpm</div></div></div>
          <div class="kpi-card stable"><div><div class="kpi-label">Avg SpO2</div><div class="kpi-value">${p.vitals.spo2}%</div></div></div>
          <div class="kpi-card watch"><div><div class="kpi-label">Avg Temperature</div><div class="kpi-value">${p.vitals.temp} °C</div></div></div>
          <div class="kpi-card ${cls}"><div><div class="kpi-label">Alerts</div><div class="kpi-value">${pAlerts.length} ${p.status}</div></div></div>
        </div>

        <div class="grid-2" style="grid-template-columns:1.5fr 1fr;margin-bottom:18px">
          <div class="card card-white">
            <div class="card-title" style="margin-bottom:10px">Vitals trend · 24 hours</div>
            ${render24hChart(p, false)}
          </div>
          <div class="card card-white">
            <div class="card-title" style="margin-bottom:12px">Clinical Summary</div>
            <div style="display:flex;flex-direction:column;gap:10px;font-size:13.5px">
              <div><span class="badge badge-${cls}">${p.status}</span> Current status (${escapeHtml(p.diagnosis)})</div>
              <div><strong>FAST HUGS BID:</strong> ${doneFH} / 11 items completed</div>
              <div><strong>Medications:</strong> ${pMeds.length} scheduled / administered</div>
              <div><strong>Attending:</strong> ${escapeHtml(p.doctor)}</div>
            </div>
          </div>
        </div>

        <!-- 1. HISTORY IN REPORT -->
        <div class="history-section-card">
          <div class="history-section-title"><span class="num-pill">1</span> Patient Medical History</div>
          <div class="kv-grid" style="margin-bottom:12px">
            <div class="kv-item"><div class="kv-label">Name</div><div class="kv-val">${escapeHtml(h.personal.name)}</div></div>
            <div class="kv-item"><div class="kv-label">Age / Sex</div><div class="kv-val">${escapeHtml(h.personal.age)} · ${escapeHtml(h.personal.sex)}</div></div>
            <div class="kv-item"><div class="kv-label">Occupation</div><div class="kv-val">${escapeHtml(h.personal.occupation)}</div></div>
            <div class="kv-item"><div class="kv-label">Special Habits</div><div class="kv-val">${escapeHtml(h.personal.specialHabits)}</div></div>
          </div>
          <div style="display:grid;gap:8px;font-size:13.5px">
            <div><strong>Chief Complaint & Duration:</strong> ${escapeHtml(h.complaint)} (${escapeHtml(h.duration)})</div>
            <div><strong>History of Present Illness:</strong> ${escapeHtml(h.hpi)}</div>
            <div><strong>Past History — Operations:</strong> ${escapeHtml(h.past.operations)} | <strong>Diseases:</strong> ${escapeHtml(h.past.diseases)} | <strong>Prior Meds:</strong> ${escapeHtml(h.past.medications)}</div>
            <div><strong>Family History:</strong> ${escapeHtml(h.family)}</div>
          </div>
        </div>

        <!-- 2. LAST MEDICATIONS IN REPORT -->
        <div class="history-section-card">
          <div class="history-section-title"><span class="num-pill">2</span> Last Medications</div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Medication</th><th>Route</th><th>Dose</th><th>Time</th><th>Status</th></tr></thead>
              <tbody>
                ${pMeds.map(m => `
                  <tr>
                    <td style="font-weight:700">${escapeHtml(m.name)}</td>
                    <td>${escapeHtml(m.route)}</td>
                    <td>${escapeHtml(m.dose)}</td>
                    <td>${m.time}</td>
                    <td><span class="badge badge-${getStatusClass(m.status)}">${m.status}</span></td>
                  </tr>`).join('') || `<tr><td colspan="5">No medications recorded.</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>

        <!-- 3. LABS IN REPORT -->
        <div class="history-section-card">
          <div class="history-section-title"><span class="num-pill">3</span> Laboratory Results (${escapeHtml(l.updatedAt)})</div>
          <div class="kv-grid">
            <div class="kv-item"><div class="kv-label">CBC</div><div class="kv-val">WBC ${l.cbc.wbc} · Hb ${l.cbc.hb} · Plt ${l.cbc.plt}</div></div>
            <div class="kv-item"><div class="kv-label">Kidney Function (KFT)</div><div class="kv-val">Cr ${l.kft.creatinine} · Urea ${l.kft.urea} · eGFR ${l.kft.egfr}</div></div>
            <div class="kv-item"><div class="kv-label">Liver Function (LFT)</div><div class="kv-val">ALT ${l.lft.alt} · AST ${l.lft.ast} · Bil ${l.lft.bilirubin} · Alb ${l.lft.albumin}</div></div>
            <div class="kv-item"><div class="kv-label">Electrolytes</div><div class="kv-val">Na ${l.electrolytes.na} · K ${l.electrolytes.k} · Ca ${l.electrolytes.ca}</div></div>
            <div class="kv-item"><div class="kv-label">CRP</div><div class="kv-val">${l.crp} mg/L</div></div>
            <div class="kv-item"><div class="kv-label">ABG</div><div class="kv-val">pH ${l.abg.ph} · PaCO2 ${l.abg.paco2} · PaO2 ${l.abg.pao2} · HCO3 ${l.abg.hco3} · Lac ${l.abg.lactate}</div></div>
          </div>
        </div>

        <!-- DOCTOR'S NOTES -->
        <div class="card card-white">
          <div class="card-title" style="margin-bottom:10px">Doctor's notes</div>
          <textarea class="form-textarea" id="report-doctor-note" rows="4" placeholder="Add a note for this report...">${escapeHtml(p.doctorNote || '')}</textarea>
          <div class="no-print" style="margin-top:12px">
            <button class="btn-primary btn-sm" data-save-report-note="${p.id}">Save note</button>
          </div>
        </div>`;
    }

    /* ================= 9. AI RISK ANALYSIS (Figma Page 25) ================= */
    function renderAI() {
      const selP = state.patients.find(p => p.id === state.aiPatientId) || state.patients[state.patients.length - 1];
      return `
        <div class="grid-3" style="margin-bottom:20px">
          ${state.patients.map(p => {
            const cls = getStatusClass(p.status);
            const barColor = cls === 'critical' ? '#a32130' : cls === 'watch' ? '#d97706' : '#0f766e';
            return `
              <div class="patient-card" data-ai-select="${p.id}" style="cursor:pointer;border-color:${selP.id===p.id?'var(--cyan)':'var(--border)'}">
                <div style="display:flex;align-items:center;justify-content:space-between">
                  <div style="display:flex;align-items:center;gap:10px">
                    <span class="bed-badge ${cls}">${p.bed}</span>
                    <div>
                      <div style="font-weight:700">${escapeHtml(p.name)}</div>
                      <div style="font-size:12px;color:var(--text-muted)">Bed ${p.bed}</div>
                    </div>
                  </div>
                  <span class="badge badge-${cls}">${p.risk.level}</span>
                </div>
                <div>
                  <div style="font-size:36px;font-weight:800;color:${barColor};line-height:1">${p.risk.score}%</div>
                  <div style="font-size:12px;color:var(--text-muted);margin:4px 0 8px">estimated risk</div>
                  <div class="progress-track"><div class="progress-fill" style="width:${p.risk.score}%;background:${barColor}"></div></div>
                </div>
                <div style="font-size:12.5px;color:var(--text-secondary)">
                  <div style="font-weight:700;margin-bottom:5px;color:var(--text-muted)">Contributing factors</div>
                  ${p.risk.factors.map(f => `<div style="margin-bottom:3px"><span style="color:${barColor}">●</span> ${escapeHtml(f)}</div>`).join('')}
                </div>
              </div>`;
          }).join('')}
        </div>

        <div class="grid-2" style="grid-template-columns:1.55fr 1fr;margin-bottom:16px">
          <div class="card card-white">
            <div class="card-header">
              <div class="card-title">Vitals trend · Bed ${selP.bed} (${escapeHtml(selP.name)})</div>
              <div style="display:flex;gap:12px;font-size:12px;font-weight:600">
                <span style="color:#2867c3">● HR</span>
                <span style="color:#0f766e">● SpO2</span>
              </div>
            </div>
            ${render24hChart(selP, false)}
            ${selP.risk.score >= 70 ? `<div style="text-align:right;margin-top:8px"><span class="badge" style="background:var(--critical-text);color:#fff;padding:6px 16px">Risk alert: elevated (${selP.risk.score}%)</span></div>` : ''}
          </div>

          <div class="card card-white">
            <div class="card-title" style="margin-bottom:14px">Insights</div>
            <div style="display:flex;flex-direction:column;gap:12px">
              ${state.patients.slice().reverse().map(p => {
                const cls = getStatusClass(p.status);
                return `
                  <div style="display:flex;align-items:center;gap:12px;cursor:pointer" data-ai-select="${p.id}">
                    <span class="icon-box ${cls}" style="width:38px;height:38px">${ICONS.ai}</span>
                    <div>
                      <div style="font-weight:700;font-size:13.5px">Bed ${p.bed} ${escapeHtml(p.risk.factors[0])}</div>
                      <div style="font-size:12px;color:var(--text-muted)">Updated ${p.lastUpdate}</div>
                    </div>
                  </div>`;
              }).join('')}
            </div>
          </div>
        </div>

        <div style="background:var(--cyan-soft);color:var(--royal);padding:12px 18px;border-radius:12px;font-size:13px;font-weight:600;display:flex;align-items:center;gap:10px">
          ${ICONS.ai} AI assists medical staff. It does not replace medical diagnosis or clinical decisions.
        </div>`;
    }

    /* ================= 10. PROFILE SETTINGS (Figma Page 26 & 40) ================= */
    function renderSettings() {
      const isNurse = state.user.role === 'Nurse';
      return `
        <div class="grid-2" style="margin-bottom:18px">
          ${!isNurse ? `
            <div class="card card-white">
              <div class="card-title" style="margin-bottom:14px">Your team or staff</div>
              ${state.staff.map(s => `
                <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px dashed var(--border-light)">
                  <div style="display:flex;align-items:center;gap:12px">
                    <span class="icon-box" style="width:38px;height:38px;border-radius:50%">${ICONS.patients}</span>
                    <div>
                      <div style="font-weight:700;font-size:14px">${escapeHtml(s.name)}</div>
                      <div style="font-size:12px;color:var(--text-muted)">${s.role}</div>
                    </div>
                  </div>
                  <span class="badge ${s.role==='Doctor'?'badge-info':'badge-stable'}">${s.role}</span>
                </div>`).join('')}
            </div>` : ''}

          <div class="card card-white">
            <div class="card-title" style="margin-bottom:14px">Change name</div>
            <form id="settings-name-form">
              <div class="form-group">
                <label class="form-label">Full name</label>
                <input class="form-input" id="settings-name-input" value="${escapeHtml(state.user.name)}" required />
              </div>
              <div class="form-group">
                <label class="form-label">Role</label>
                <input class="form-input" value="${escapeHtml(state.user.role)}" disabled style="background:#f3f6f9" />
                ${isNurse ? `<div style="font-size:11.5px;color:var(--text-muted);margin-top:4px">Your role is set by the hospital administrator.</div>` : ''}
              </div>
              <button type="submit" class="btn-primary btn-full">Save changes</button>
            </form>
          </div>

          <div class="card card-white">
            <div class="card-title" style="margin-bottom:14px">Select profile pic</div>
            <div style="display:flex;gap:14px;flex-wrap:wrap;margin-bottom:18px">
              ${AVATAR_COLORS.map(c => `
                <button type="button" data-pick-avatar="${c.id}" style="width:54px;height:54px;border-radius:50%;background:${c.bg};color:${c.fg};border:3px solid ${state.user.avatarColor===c.id && !state.user.avatarImg ? 'var(--cyan)' : 'transparent'};display:flex;align-items:center;justify-content:center">
                  ${ICONS.patients}
                </button>`).join('')}
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap">
              <label class="btn-outline" style="cursor:pointer">
                Upload photo
                <input type="file" id="avatar-upload-input" accept="image/*" style="display:none" />
              </label>
              <button class="btn-primary" id="save-avatar-btn">Save picture</button>
            </div>
          </div>

          <div class="card card-white">
            <div class="card-title" style="margin-bottom:14px">${isNurse ? 'My assigned patients' : 'Your patients'}</div>
            ${state.patients.map(p => `
              <div data-open-patient="${p.id}" style="cursor:pointer;display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px dashed var(--border-light)">
                <div style="display:flex;align-items:center;gap:12px">
                  <span class="bed-badge ${getStatusClass(p.status)}">${p.bed}</span>
                  <div>
                    <div style="font-weight:700">${escapeHtml(p.name)}</div>
                    <div style="font-size:12px;color:var(--text-muted)">Bed ${p.bed}</div>
                  </div>
                </div>
                <span class="badge badge-${getStatusClass(p.status)}">${p.status}</span>
              </div>`).join('')}
          </div>
        </div>`;
    }

    /* ================= 11. ACCESS DENIED (Figma Page 39) ================= */
    function renderAccessDenied() {
      return `
        <div class="card card-white denied-card">
          <div class="denied-icon">${ICONS.lock}</div>
          <h2 style="font-size:28px;font-weight:800;margin-bottom:8px">Access denied</h2>
          <p style="color:var(--text-secondary);font-size:15px;margin-bottom:14px">Reports and AI are available to doctors only.<br/>Your role: <strong>Nurse</strong></p>
          <div style="display:flex;justify-content:center;gap:8px;margin-bottom:24px">
            <span class="badge badge-info">Role: Nurse</span>
            <span class="badge badge-critical">Doctor only</span>
          </div>
          <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-bottom:24px">
            <button class="btn-primary" data-nav="dashboard">Back to dashboard</button>
            <button class="btn-outline" id="ask-doctor-btn">Ask a doctor</button>
          </div>
          <div style="font-size:12px;color:var(--text-muted)">What you can open: Dashboard · My patients · Monitoring · Alerts · Calendar · Medications · Profile settings</div>
        </div>`;
    }

    /* ================= MODALS ================= */
    function openModal(html) {
      const root = document.getElementById('modal-root');
      root.innerHTML = `<div class="modal-backdrop" id="modal-backdrop"><div class="modal-box">${html}</div></div>`;
      document.getElementById('modal-backdrop').addEventListener('click', e => {
        if (e.target.id === 'modal-backdrop') closeModal();
      });
    }

    function closeModal() {
      document.getElementById('modal-root').innerHTML = '';
    }

    function openQrModal() {
      openModal(`
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <h3 style="font-size:19px;font-weight:700">Scan Bed / Patient QR Code</h3>
          <button onclick="closeModal()" style="font-size:20px;color:var(--text-muted)">✕</button>
        </div>
        <div style="background:var(--navy);color:#fff;border-radius:16px;padding:26px;text-align:center;margin-bottom:16px">
          <div style="width:120px;height:120px;margin:0 auto 12px;border:3px dashed var(--cyan);border-radius:14px;display:flex;align-items:center;justify-content:center;color:var(--cyan)">
            ${ICONS.qr}
          </div>
          <div style="font-size:13px;color:rgba(255,255,255,0.8)">Simulated QR Scanner — select a wristband/bed code below to jump directly to the patient record:</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px">
          ${state.patients.map(p => `
            <button class="btn-outline btn-full" onclick="jumpToPatientFromQr('${p.id}')">Bed ${p.bed} · ${escapeHtml(p.name)} (${p.code})</button>`).join('')}
        </div>
      `);
    }

    window.closeModal = closeModal;
    window.jumpToPatientFromQr = function(pid) {
      closeModal();
      state.selectedPatientId = pid;
      state.activePage = 'patient-detail';
      render();
      showToast('QR verified — opened patient record.');
    };

    function openEditHistoryModal(p) {
      const h = p.history;
      openModal(`
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <h3 style="font-size:19px;font-weight:700">Edit Medical History — ${escapeHtml(p.name)}</h3>
          <button onclick="closeModal()" style="font-size:20px;color:var(--text-muted)">✕</button>
        </div>
        <form id="edit-history-form">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div class="form-group"><label class="form-label">1. Name</label><input class="form-input" id="eh-name" value="${escapeHtml(h.personal.name)}" required/></div>
            <div class="form-group"><label class="form-label">Age</label><input class="form-input" id="eh-age" value="${escapeHtml(h.personal.age)}" required/></div>
            <div class="form-group"><label class="form-label">Sex</label><input class="form-input" id="eh-sex" value="${escapeHtml(h.personal.sex)}" required/></div>
            <div class="form-group"><label class="form-label">Occupation</label><input class="form-input" id="eh-occ" value="${escapeHtml(h.personal.occupation)}"/></div>
          </div>
          <div class="form-group"><label class="form-label">Special habit of medical importance (smoker / etc.)</label><input class="form-input" id="eh-habit" value="${escapeHtml(h.personal.specialHabits)}"/></div>
          <div style="display:grid;grid-template-columns:2fr 1fr;gap:10px">
            <div class="form-group"><label class="form-label">2. Chief Complaint</label><input class="form-input" id="eh-comp" value="${escapeHtml(h.complaint)}"/></div>
            <div class="form-group"><label class="form-label">Duration</label><input class="form-input" id="eh-dur" value="${escapeHtml(h.duration)}"/></div>
          </div>
          <div class="form-group"><label class="form-label">3. History of Present Illness (HPI)</label><textarea class="form-textarea" id="eh-hpi" rows="3">${escapeHtml(h.hpi)}</textarea></div>
          <div class="form-group"><label class="form-label">4. Past History — Operations</label><input class="form-input" id="eh-ops" value="${escapeHtml(h.past.operations)}"/></div>
          <div class="form-group"><label class="form-label">Past History — Diseases</label><input class="form-input" id="eh-dis" value="${escapeHtml(h.past.diseases)}"/></div>
          <div class="form-group"><label class="form-label">Past History — Medications</label><input class="form-input" id="eh-meds" value="${escapeHtml(h.past.medications)}"/></div>
          <div class="form-group"><label class="form-label">5. Family History (if relevant)</label><textarea class="form-textarea" id="eh-fam" rows="2">${escapeHtml(h.family)}</textarea></div>
          <div style="display:flex;justify-content:flex-end;gap:10px">
            <button type="button" class="btn-outline" onclick="closeModal()">Cancel</button>
            <button type="submit" class="btn-primary">Save History</button>
          </div>
        </form>
      `);
      document.getElementById('edit-history-form').addEventListener('submit', e => {
        e.preventDefault();
        p.history = {
          personal: {
            name: document.getElementById('eh-name').value.trim(),
            age: document.getElementById('eh-age').value.trim(),
            sex: document.getElementById('eh-sex').value.trim(),
            occupation: document.getElementById('eh-occ').value.trim(),
            specialHabits: document.getElementById('eh-habit').value.trim()
          },
          complaint: document.getElementById('eh-comp').value.trim(),
          duration: document.getElementById('eh-dur').value.trim(),
          hpi: document.getElementById('eh-hpi').value.trim(),
          past: {
            operations: document.getElementById('eh-ops').value.trim(),
            diseases: document.getElementById('eh-dis').value.trim(),
            medications: document.getElementById('eh-meds').value.trim()
          },
          family: document.getElementById('eh-fam').value.trim()
        };
        p.name = p.history.personal.name || p.name;
        saveState();
        closeModal();
        render();
        showToast('Medical history updated & synced to report.');
      });
    }

    function openEditLabsModal(p) {
      const l = p.labs;
      openModal(`
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <h3 style="font-size:19px;font-weight:700">Update Labs — ${escapeHtml(p.name)}</h3>
          <button onclick="closeModal()" style="font-size:20px;color:var(--text-muted)">✕</button>
        </div>
        <form id="edit-labs-form">
          <div style="font-weight:700;font-size:13px;color:var(--royal);margin-bottom:8px">CBC</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px">
            <div><label class="form-label">WBC</label><input class="form-input" id="el-wbc" type="number" step="0.1" value="${l.cbc.wbc}"/></div>
            <div><label class="form-label">Hb</label><input class="form-input" id="el-hb" type="number" step="0.1" value="${l.cbc.hb}"/></div>
            <div><label class="form-label">Platelets</label><input class="form-input" id="el-plt" type="number" value="${l.cbc.plt}"/></div>
          </div>
          <div style="font-weight:700;font-size:13px;color:var(--royal);margin-bottom:8px">KFT · LFT · CRP</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px">
            <div><label class="form-label">Creatinine</label><input class="form-input" id="el-cr" type="number" step="0.1" value="${l.kft.creatinine}"/></div>
            <div><label class="form-label">Urea</label><input class="form-input" id="el-urea" type="number" value="${l.kft.urea}"/></div>
            <div><label class="form-label">CRP</label><input class="form-input" id="el-crp" type="number" step="0.1" value="${l.crp}"/></div>
            <div><label class="form-label">ALT</label><input class="form-input" id="el-alt" type="number" value="${l.lft.alt}"/></div>
            <div><label class="form-label">AST</label><input class="form-input" id="el-ast" type="number" value="${l.lft.ast}"/></div>
            <div><label class="form-label">Bilirubin</label><input class="form-input" id="el-bil" type="number" step="0.1" value="${l.lft.bilirubin}"/></div>
          </div>
          <div style="font-weight:700;font-size:13px;color:var(--royal);margin-bottom:8px">Electrolytes & ABG</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px">
            <div><label class="form-label">Na+</label><input class="form-input" id="el-na" type="number" value="${l.electrolytes.na}"/></div>
            <div><label class="form-label">K+</label><input class="form-input" id="el-k" type="number" step="0.1" value="${l.electrolytes.k}"/></div>
            <div><label class="form-label">Ca2+</label><input class="form-input" id="el-ca" type="number" step="0.1" value="${l.electrolytes.ca}"/></div>
            <div><label class="form-label">ABG pH</label><input class="form-input" id="el-ph" type="number" step="0.01" value="${l.abg.ph}"/></div>
            <div><label class="form-label">PaCO2</label><input class="form-input" id="el-pco2" type="number" value="${l.abg.paco2}"/></div>
            <div><label class="form-label">PaO2</label><input class="form-input" id="el-po2" type="number" value="${l.abg.pao2}"/></div>
            <div><label class="form-label">HCO3-</label><input class="form-input" id="el-hco3" type="number" value="${l.abg.hco3}"/></div>
            <div><label class="form-label">Lactate</label><input class="form-input" id="el-lac" type="number" step="0.1" value="${l.abg.lactate}"/></div>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:10px">
            <button type="button" class="btn-outline" onclick="closeModal()">Cancel</button>
            <button type="submit" class="btn-primary">Save Labs</button>
          </div>
        </form>
      `);
      document.getElementById('edit-labs-form').addEventListener('submit', e => {
        e.preventDefault();
        l.updatedAt = `Today · ${formatClock()}`;
        l.cbc.wbc = parseFloat(document.getElementById('el-wbc').value) || l.cbc.wbc;
        l.cbc.hb = parseFloat(document.getElementById('el-hb').value) || l.cbc.hb;
        l.cbc.plt = parseFloat(document.getElementById('el-plt').value) || l.cbc.plt;
        l.kft.creatinine = parseFloat(document.getElementById('el-cr').value) || l.kft.creatinine;
        l.kft.urea = parseFloat(document.getElementById('el-urea').value) || l.kft.urea;
        l.crp = parseFloat(document.getElementById('el-crp').value) || l.crp;
        l.lft.alt = parseFloat(document.getElementById('el-alt').value) || l.lft.alt;
        l.lft.ast = parseFloat(document.getElementById('el-ast').value) || l.lft.ast;
        l.lft.bilirubin = parseFloat(document.getElementById('el-bil').value) || l.lft.bilirubin;
        l.electrolytes.na = parseFloat(document.getElementById('el-na').value) || l.electrolytes.na;
        l.electrolytes.k = parseFloat(document.getElementById('el-k').value) || l.electrolytes.k;
        l.electrolytes.ca = parseFloat(document.getElementById('el-ca').value) || l.electrolytes.ca;
        l.abg.ph = parseFloat(document.getElementById('el-ph').value) || l.abg.ph;
        l.abg.paco2 = parseFloat(document.getElementById('el-pco2').value) || l.abg.paco2;
        l.abg.pao2 = parseFloat(document.getElementById('el-po2').value) || l.abg.pao2;
        l.abg.hco3 = parseFloat(document.getElementById('el-hco3').value) || l.abg.hco3;
        l.abg.lactate = parseFloat(document.getElementById('el-lac').value) || l.abg.lactate;
        p.timeline.unshift({ time: formatClock(), event: 'Labs updated', details: `WBC ${l.cbc.wbc} · Cr ${l.kft.creatinine} · K+ ${l.electrolytes.k} · pH ${l.abg.ph}`, status: 'Reviewed' });
        saveState();
        closeModal();
        render();
        showToast('Lab results saved & synced to report.');
      });
    }

    function openAddMedModal() {
      openModal(`
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <h3 style="font-size:19px;font-weight:700">Prescribe New Medication</h3>
          <button onclick="closeModal()" style="font-size:20px;color:var(--text-muted)">✕</button>
        </div>
        <form id="add-med-form">
          <div class="form-group">
            <label class="form-label">Patient</label>
            <select class="form-select" id="am-patient">
              ${state.patients.map(p => `<option value="${p.id}">Bed ${p.bed} · ${escapeHtml(p.name)}</option>`).join('')}
            </select>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div class="form-group"><label class="form-label">Medication Name</label><input class="form-input" id="am-name" required placeholder="e.g. Vancomycin"/></div>
            <div class="form-group"><label class="form-label">Route</label><select class="form-select" id="am-route"><option>IV</option><option>Oral</option><option>Subcutaneous</option><option>IM</option></select></div>
            <div class="form-group"><label class="form-label">Dose</label><input class="form-input" id="am-dose" required placeholder="e.g. 1 g"/></div>
            <div class="form-group"><label class="form-label">Time</label><input class="form-input" id="am-time" required value="08:00 PM"/></div>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:10px">
            <button type="button" class="btn-outline" onclick="closeModal()">Cancel</button>
            <button type="submit" class="btn-primary">Prescribe</button>
          </div>
        </form>
      `);
      document.getElementById('add-med-form').addEventListener('submit', e => {
        e.preventDefault();
        const pid = document.getElementById('am-patient').value;
        const p = state.patients.find(x => x.id === pid);
        state.medications.unshift({
          id: 'm' + Date.now(),
          name: document.getElementById('am-name').value.trim(),
          route: document.getElementById('am-route').value,
          patientId: pid,
          patientName: p.name,
          bed: 'Bed ' + p.bed,
          dose: document.getElementById('am-dose').value.trim(),
          time: document.getElementById('am-time').value.trim(),
          status: 'Due'
        });
        saveState();
        closeModal();
        render();
        showToast('Medication order prescribed.');
      });
    }

    function openAdmitPatientModal() {
      const nextNum = state.patients.length + 1;
      const nextBed = String(nextNum).padStart(2, '0');
      openModal(`
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <h3 style="font-size:19px;font-weight:700">Admit New ICU Patient (Bed ${nextBed})</h3>
          <button onclick="closeModal()" style="font-size:20px;color:var(--text-muted)">✕</button>
        </div>
        <form id="admit-patient-form">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div class="form-group"><label class="form-label">Full Name</label><input class="form-input" id="ap-name" required placeholder="e.g. Kareem Adel"/></div>
            <div class="form-group"><label class="form-label">Age</label><input class="form-input" id="ap-age" required placeholder="e.g. 52 years"/></div>
            <div class="form-group"><label class="form-label">Sex</label><select class="form-select" id="ap-sex"><option>Male</option><option>Female</option></select></div>
            <div class="form-group"><label class="form-label">Status</label><select class="form-select" id="ap-status"><option>Stable</option><option>Watch</option><option>Critical</option></select></div>
          </div>
          <div class="form-group"><label class="form-label">Diagnosis</label><input class="form-input" id="ap-diag" required placeholder="e.g. Acute Coronary Syndrome"/></div>
          <div class="form-group"><label class="form-label">Occupation & Special Habits</label><input class="form-input" id="ap-habit" placeholder="e.g. Driver, Smoker"/></div>
          <div class="form-group"><label class="form-label">Chief Complaint & Duration</label><input class="form-input" id="ap-comp" placeholder="e.g. Chest pain for 4 hours"/></div>
          <div style="display:flex;justify-content:flex-end;gap:10px">
            <button type="button" class="btn-outline" onclick="closeModal()">Cancel</button>
            <button type="submit" class="btn-primary">Admit Patient</button>
          </div>
        </form>
      `);
      document.getElementById('admit-patient-form').addEventListener('submit', e => {
        e.preventDefault();
        const nm = document.getElementById('ap-name').value.trim();
        const st = document.getElementById('ap-status').value;
        const newP = JSON.parse(JSON.stringify(state.patients[0]));
        newP.id = 'p' + Date.now();
        newP.code = 'P' + nextNum;
        newP.bed = nextBed;
        newP.name = nm;
        newP.status = st;
        newP.dayInIcu = 1;
        newP.diagnosis = document.getElementById('ap-diag').value.trim();
        newP.history.personal.name = nm;
        newP.history.personal.age = document.getElementById('ap-age').value.trim();
        newP.history.personal.sex = document.getElementById('ap-sex').value;
        newP.history.personal.specialHabits = document.getElementById('ap-habit').value.trim() || 'Not specified';
        newP.history.complaint = document.getElementById('ap-comp').value.trim() || 'ICU Admission';
        newP.history.duration = 'Day 1';
        state.patients.push(newP);
        saveState();
        closeModal();
        render();
        showToast(`${nm} admitted to Bed ${nextBed}.`);
      });
    }

    function downloadPatientReport(pid) {
      const p = state.patients.find(x => x.id === pid);
      if (!p) return;
      const pMeds = state.medications.filter(m => m.patientId === p.id);
      const h = p.history;
      const l = p.labs;
      const text = [
        `SMART ICU — CLINICAL PATIENT REPORT (${p.code})`,
        `Patient: ${p.name} | Bed: ${p.bed} | Status: ${p.status} | Attending: ${p.doctor}`,
        `Generated: ${formatNowDate()}`,
        ``,
        `=== 1. MEDICAL HISTORY ===`,
        `Personal: ${h.personal.name}, ${h.personal.age}, ${h.personal.sex}, ${h.personal.occupation}`,
        `Special Habits: ${h.personal.specialHabits}`,
        `Chief Complaint & Duration: ${h.complaint} (${h.duration})`,
        `HPI: ${h.hpi}`,
        `Past History — Operations: ${h.past.operations} | Diseases: ${h.past.diseases} | Meds: ${h.past.medications}`,
        `Family History: ${h.family}`,
        ``,
        `=== 2. LAST MEDICATIONS ===`,
        ...pMeds.map(m => `- ${m.name} (${m.route}) ${m.dose} at ${m.time} [${m.status}]`),
        ``,
        `=== 3. LABS (${l.updatedAt}) ===`,
        `CBC: WBC ${l.cbc.wbc}, RBC ${l.cbc.rbc}, Hb ${l.cbc.hb}, Hct ${l.cbc.hct}%, Plt ${l.cbc.plt}`,
        `KFT: Creatinine ${l.kft.creatinine}, Urea ${l.kft.urea}, eGFR ${l.kft.egfr}`,
        `LFT: ALT ${l.lft.alt}, AST ${l.lft.ast}, Bilirubin ${l.lft.bilirubin}, Albumin ${l.lft.albumin}, ALP ${l.lft.alp}`,
        `Electrolytes: Na ${l.electrolytes.na}, K ${l.electrolytes.k}, Ca ${l.electrolytes.ca} | CRP: ${l.crp}`,
        `ABG: pH ${l.abg.ph}, PaCO2 ${l.abg.paco2}, PaO2 ${l.abg.pao2}, HCO3 ${l.abg.hco3}, Lactate ${l.abg.lactate}`,
        ``,
        `=== 4. DOCTOR'S NOTES ===`,
        p.doctorNote || 'None'
      ].join('\n');
      const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `SmartICU_Report_${p.code}_${p.name.replace(/\s+/g,'_')}.txt`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast(`Downloaded clinical report for ${p.name}.`);
    }

    /* ================= ECG ANIMATION ENGINE ================= */
    function startEcgAnimation() {
      if (ecgAnimFrame) cancelAnimationFrame(ecgAnimFrame);
      function draw() {
        const canvases = document.querySelectorAll('canvas.ecg-canvas');
        if (canvases.length) {
          ecgPhase += state.liveEnabled ? 0.045 : 0;
          canvases.forEach(cv => {
            const rect = cv.getBoundingClientRect();
            const w = Math.max(200, Math.floor(rect.width));
            const h = parseInt(cv.getAttribute('height') || '68', 10);
            if (cv.width !== w) cv.width = w;
            const ctx = cv.getContext('2d');
            const hr = parseFloat(cv.dataset.ecgHr) || 78;
            const isLight = cv.dataset.ecgTheme === 'light';

            ctx.clearRect(0, 0, w, h);
            if (isLight) {
              ctx.strokeStyle = '#edf2f7';
              ctx.lineWidth = 1;
              for (let x = 0; x < w; x += 22) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
              for (let y = 0; y < h; y += 22) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
            }

            ctx.strokeStyle = isLight ? '#0f9d58' : '#39bbea';
            ctx.lineWidth = isLight ? 2.2 : 2.1;
            ctx.beginPath();
            const mid = h * 0.58;
            const amp = h * 0.38;
            const freq = (hr / 60) * 0.018;
            for (let x = 0; x < w; x++) {
              const t = (x * freq + ecgPhase) % 1;
              let yOff = 0;
              if (t > 0.10 && t < 0.18) yOff = -Math.sin(((t - 0.10) / 0.08) * Math.PI) * amp * 0.18; // P
              else if (t > 0.24 && t < 0.27) yOff = amp * 0.18; // Q
              else if (t >= 0.27 && t < 0.31) yOff = -amp * 1.05; // R
              else if (t >= 0.31 && t < 0.35) yOff = amp * 0.32; // S
              else if (t > 0.44 && t < 0.58) yOff = -Math.sin(((t - 0.44) / 0.14) * Math.PI) * amp * 0.32; // T
              const y = mid + yOff;
              if (x === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.stroke();
          });
        }
        ecgAnimFrame = requestAnimationFrame(draw);
      }
      ecgAnimFrame = requestAnimationFrame(draw);
    }

    /* ================= LIVE 2-SECOND VITALS REFRESH ================= */
    function startLiveTicker() {
      if (liveInterval) clearInterval(liveInterval);
      liveInterval = setInterval(() => {
        const clk = document.getElementById('live-clock');
        if (clk) clk.textContent = formatClock();
        if (!state.liveEnabled) return;

        // Subtle realistic physiological fluctuation every 2s
        state.patients.forEach(p => {
          const dHr = Math.floor(Math.random() * 3) - 1;
          const baseHr = p.status === 'Critical' ? 105 : p.status === 'Watch' ? 98 : 78;
          p.vitals.hr = Math.max(baseHr - 4, Math.min(baseHr + 5, p.vitals.hr + dHr));
          const dSpo2 = Math.random() > 0.72 ? (Math.random() > 0.5 ? 1 : -1) : 0;
          const baseSp = p.status === 'Critical' ? 91 : p.status === 'Watch' ? 93 : 98;
          p.vitals.spo2 = Math.max(baseSp - 1, Math.min(100, Math.min(baseSp + 1, p.vitals.spo2 + dSpo2)));
          p.trends.hr = p.trends.hr.slice(1).concat(p.vitals.hr);
          p.trends.spo2 = p.trends.spo2.slice(1).concat(p.vitals.spo2);
        });

        // Re-render only when user isn't typing in an input/textarea
        const activeTag = document.activeElement?.tagName;
        const modalOpen = document.getElementById('modal-root').innerHTML !== '';
        if (!modalOpen && activeTag !== 'INPUT' && activeTag !== 'TEXTAREA' && activeTag !== 'SELECT') {
          if (state.screen === 'app' && ['dashboard', 'monitoring', 'patient-detail'].includes(state.activePage)) {
            if (state.activePage !== 'patient-detail' || state.patientDetailTab === 'overview') {
              render();
            }
          }
        }
      }, 2000);
    }

    function formatClock() {
      return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
    function formatNowDate(withTime = true) {
      const d = new Date();
      const datePart = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: '2-digit', year: 'numeric' });
      return withTime ? `${datePart} · ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : datePart;
    }

    /* ================= MASTER RENDER & EVENT BINDING ================= */
    function render() {
      const app = document.getElementById('app');
      if (state.screen === 'auth') app.innerHTML = renderAuthScreen();
      else app.innerHTML = renderAppShell();

      bindEvents();
      startEcgAnimation();
    }

    function bindEvents() {
      // Auth events
      document.querySelectorAll('[data-auth-role]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.authRole = btn.dataset.authRole;
          render();
        });
      });
      const toggleAuth = document.getElementById('toggle-auth-mode');
      if (toggleAuth) toggleAuth.addEventListener('click', () => {
        state.authMode = state.authMode === 'login' ? 'register' : 'login';
        render();
      });
      const forgotBtn = document.getElementById('forgot-pass-btn');
      if (forgotBtn) forgotBtn.addEventListener('click', () => showToast('Password reset link sent to your hospital email.'));
      const authForm = document.getElementById('auth-form');
      if (authForm) authForm.addEventListener('submit', e => {
        e.preventDefault();
        const nameEl = document.getElementById('auth-name');
        const emailEl = document.getElementById('auth-email');
        state.user.role = state.authRole;
        state.user.name = nameEl ? nameEl.value.trim() : (state.authRole === 'Doctor' ? 'Dr. Ahmad abo elil' : 'Sara Hassan');
        state.user.email = emailEl.value.trim();
        state.screen = 'app';
        state.activePage = 'dashboard';
        saveState();
        render();
        showToast(`Signed in as ${state.user.name} (${state.user.role})`);
      });

      // Sidebar & Topbar
      document.querySelectorAll('[data-nav]').forEach(el => {
        el.addEventListener('click', () => {
          state.activePage = el.dataset.nav;
          state.reportPatientId = null;
          state.sidebarOpen = false;
          render();
        });
      });
      document.querySelectorAll('[data-switch-role]').forEach(btn => {
        btn.addEventListener('click', () => {
          const r = btn.dataset.switchRole;
          state.user.role = r;
          state.user.name = r === 'Doctor' ? 'Dr. Ahmad abo elil' : 'Sara Hassan';
          saveState();
          render();
          showToast(`Switched view to ${r} (${state.user.name})`);
        });
      });
      const logoutBtn = document.getElementById('logout-btn');
      if (logoutBtn) logoutBtn.addEventListener('click', () => { state.screen = 'auth'; render(); });
      const mobBtn = document.getElementById('mobile-menu-btn');
      if (mobBtn) mobBtn.addEventListener('click', () => { state.sidebarOpen = !state.sidebarOpen; render(); });
      const overlay = document.getElementById('sidebar-overlay');
      if (overlay) overlay.addEventListener('click', () => { state.sidebarOpen = false; render(); });
      const liveBtn = document.getElementById('toggle-live-btn');
      if (liveBtn) liveBtn.addEventListener('click', () => {
        state.liveEnabled = !state.liveEnabled;
        render();
        showToast(state.liveEnabled ? 'Live 2s vitals refresh resumed.' : 'Live refresh paused.');
      });

      // QR Modal
      document.querySelectorAll('#open-qr-modal').forEach(btn => btn.addEventListener('click', openQrModal));

      // Tasks toggle
      document.querySelectorAll('[data-toggle-task]').forEach(el => {
        el.addEventListener('click', () => {
          const t = state.tasks.find(x => x.id === el.dataset.toggleTask);
          if (t) { t.done = !t.done; saveState(); render(); }
        });
      });

      // Patients page
      const pSearch = document.getElementById('patients-search-input');
      if (pSearch) pSearch.addEventListener('input', e => {
        state.patientsSearch = e.target.value;
        render();
        const inp = document.getElementById('patients-search-input');
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      });
      document.querySelectorAll('[data-pfilter]').forEach(btn => btn.addEventListener('click', () => { state.patientsFilter = btn.dataset.pfilter; render(); }));
      document.querySelectorAll('[data-pview]').forEach(btn => btn.addEventListener('click', () => { state.patientsViewMode = btn.dataset.pview; render(); }));
      document.querySelectorAll('[data-open-patient]').forEach(el => el.addEventListener('click', () => {
        state.selectedPatientId = el.dataset.openPatient;
        state.activePage = 'patient-detail';
        render();
      }));
      const admitBtn = document.getElementById('admit-patient-btn');
      if (admitBtn) admitBtn.addEventListener('click', openAdmitPatientModal);

      // Nurse quick record vitals
      document.querySelectorAll('[data-nurse-record]').forEach(btn => btn.addEventListener('click', () => {
        state.selectedPatientId = btn.dataset.nurseRecord;
        state.activePage = 'monitoring';
        state.monitoringSubTab = 'vitals';
        render();
        setTimeout(() => document.getElementById('nurse-vitals-form')?.scrollIntoView({ behavior: 'smooth' }), 60);
      }));

      // Patient detail subtabs & edits
      document.querySelectorAll('[data-ptab]').forEach(btn => btn.addEventListener('click', () => {
        state.patientDetailTab = btn.dataset.ptab;
        render();
      }));
      const editHistBtn = document.getElementById('edit-history-btn');
      if (editHistBtn) editHistBtn.addEventListener('click', () => {
        const p = state.patients.find(x => x.id === state.selectedPatientId);
        if (p) openEditHistoryModal(p);
      });
      const editLabsBtn = document.getElementById('edit-labs-btn');
      if (editLabsBtn) editLabsBtn.addEventListener('click', () => {
        const p = state.patients.find(x => x.id === state.selectedPatientId);
        if (p) openEditLabsModal(p);
      });
      const saveNurseNote = document.getElementById('save-nurse-note-btn');
      if (saveNurseNote) saveNurseNote.addEventListener('click', () => {
        const txt = document.getElementById('nurse-note-input')?.value.trim();
        if (!txt) return showToast('Please enter a nursing observation first.');
        const p = state.patients.find(x => x.id === state.selectedPatientId);
        p.timeline.unshift({ time: formatClock(), event: 'Nursing note', details: `${state.user.name}: ${txt}`, status: 'Reviewed' });
        saveState();
        render();
        showToast('Nursing note saved & visible to doctor.');
      });

      // Monitoring & FAST HUGS BID
      document.querySelectorAll('[data-mtab]').forEach(btn => btn.addEventListener('click', () => { state.monitoringSubTab = btn.dataset.mtab; render(); }));
      document.querySelectorAll('[data-bed-vis]').forEach(chk => chk.addEventListener('change', () => {
        const p = state.patients.find(x => x.id === chk.dataset.bedVis);
        if (p) { p.visibleInMonitoring = chk.checked; saveState(); render(); }
      }));
      document.querySelectorAll('[data-fh-patient]').forEach(btn => btn.addEventListener('click', () => {
        state.monitoringFastHugsPatientId = btn.dataset.fhPatient;
        render();
      }));
      document.querySelectorAll('[data-fh-toggle]').forEach(chk => chk.addEventListener('change', () => {
        const [pid, key] = chk.dataset.fhToggle.split(':');
        const p = state.patients.find(x => x.id === pid);
        if (p) {
          if (!p.fastHugs[key]) p.fastHugs[key] = { done: false, note: '' };
          p.fastHugs[key].done = chk.checked;
          saveState();
          render();
        }
      }));
      document.querySelectorAll('[data-fh-note]').forEach(inp => inp.addEventListener('change', () => {
        const [pid, key] = inp.dataset.fhNote.split(':');
        const p = state.patients.find(x => x.id === pid);
        if (p) {
          if (!p.fastHugs[key]) p.fastHugs[key] = { done: false, note: '' };
          p.fastHugs[key].note = inp.value;
          saveState();
          showToast('FAST HUGS BID note saved.');
        }
      }));
      document.querySelectorAll('[data-reset-fasthugs]').forEach(btn => btn.addEventListener('click', () => {
        const p = state.patients.find(x => x.id === btn.dataset.resetFasthugs);
        if (p) {
          FAST_HUGS_ITEMS.forEach(it => { if (p.fastHugs[it.key]) p.fastHugs[it.key].done = false; });
          saveState();
          render();
          showToast(`FAST HUGS BID checklist reset for Bed ${p.bed}.`);
        }
      }));
      const nvForm = document.getElementById('nurse-vitals-form');
      if (nvForm) nvForm.addEventListener('submit', e => {
        e.preventDefault();
        const pid = document.getElementById('nv-patient').value;
        const p = state.patients.find(x => x.id === pid);
        const hr = parseInt(document.getElementById('nv-hr').value, 10);
        const spo2 = parseInt(document.getElementById('nv-spo2').value, 10);
        const temp = parseFloat(document.getElementById('nv-temp').value);
        const rr = parseInt(document.getElementById('nv-rr').value, 10);
        const note = document.getElementById('nv-note').value.trim();
        if (p) {
          p.vitals.hr = hr; p.vitals.spo2 = spo2; p.vitals.temp = temp; p.vitals.rr = rr;
          p.lastUpdate = 'Just now';
          p.timeline.unshift({ time: formatClock(), event: 'Vitals recorded', details: `HR ${hr} · SpO2 ${spo2}% · Temp ${temp}°C · RR ${rr}${note ? ' — ' + note : ''}`, status: p.status });
          saveState();
          render();
          showToast(`Observation saved for Bed ${p.bed}.`);
        }
      });

      // Alerts
      document.querySelectorAll('[data-afilter]').forEach(btn => btn.addEventListener('click', () => { state.alertsFilter = btn.dataset.afilter; render(); }));
      document.querySelectorAll('[data-select-alert]').forEach(row => row.addEventListener('click', e => {
        if (e.target.closest('button')) return;
        state.selectedAlertId = row.dataset.selectAlert;
        render();
      }));
      document.querySelectorAll('[data-ack-alert]').forEach(btn => btn.addEventListener('click', () => {
        const a = state.alerts.find(x => x.id === btn.dataset.ackAlert);
        if (a) { a.status = 'Resolved'; saveState(); render(); showToast(`Alert "${a.title}" acknowledged & resolved.`); }
      }));
      const escBtn = document.getElementById('escalate-send-btn');
      if (escBtn) escBtn.addEventListener('click', () => {
        const a = state.alerts.find(x => x.id === state.selectedAlertId);
        const msg = document.getElementById('escalate-msg')?.value.trim();
        const urg = document.getElementById('escalate-urgent')?.checked;
        if (a) {
          state.escalations.unshift({ id: 'e' + Date.now(), text: `${a.bed} · ${a.title}${urg ? ' [URGENT]' : ''} → Dr. Ahmad · ${formatClock()}${msg ? ' — ' + msg : ''}` });
          saveState();
          render();
          showToast('Escalated to Dr. Ahmad abo elil.');
        }
      });

      // Calendar
      document.querySelectorAll('[data-cal-day]').forEach(btn => btn.addEventListener('click', () => {
        state.calendar.selectedDay = parseInt(btn.dataset.calDay, 10);
        render();
      }));
      const calPrev = document.getElementById('cal-prev');
      if (calPrev) calPrev.addEventListener('click', () => {
        state.calendar.month--;
        if (state.calendar.month < 0) { state.calendar.month = 11; state.calendar.year--; }
        state.calendar.selectedDay = 1;
        render();
      });
      const calNext = document.getElementById('cal-next');
      if (calNext) calNext.addEventListener('click', () => {
        state.calendar.month++;
        if (state.calendar.month > 11) { state.calendar.month = 0; state.calendar.year++; }
        state.calendar.selectedDay = 1;
        render();
      });
      const addTaskForm = document.getElementById('add-task-form');
      if (addTaskForm) addTaskForm.addEventListener('submit', e => {
        e.preventDefault();
        state.tasks.push({
          id: 't' + Date.now(),
          title: document.getElementById('task-title-input').value.trim(),
          day: document.getElementById('task-day-input').value,
          time: document.getElementById('task-time-input').value.trim(),
          remind: document.getElementById('task-remind-input').checked,
          done: false
        });
        saveState();
        render();
        showToast('Task added to ICU calendar.');
      });

      // Medications
      const mSearch = document.getElementById('meds-search-input');
      if (mSearch) mSearch.addEventListener('input', e => {
        state.medsSearch = e.target.value;
        render();
        const inp = document.getElementById('meds-search-input');
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      });
      document.querySelectorAll('[data-mfilter]').forEach(btn => btn.addEventListener('click', () => { state.medsFilter = btn.dataset.mfilter; render(); }));
      document.querySelectorAll('[data-select-med]').forEach(el => el.addEventListener('click', () => { state.selectedMedId = el.dataset.selectMed; render(); }));
      document.querySelectorAll('[data-toggle-med-patient]').forEach(btn => btn.addEventListener('click', () => {
        const y = window.scrollY;
        const pid = btn.dataset.toggleMedPatient;
        if (!state.expandedMedPatients) state.expandedMedPatients = {};
        state.expandedMedPatients[pid] = !state.expandedMedPatients[pid];
        render();
        window.scrollTo(0, y);
      }));
      document.querySelectorAll('[data-mark-given]').forEach(btn => btn.addEventListener('click', () => {
        const m = state.medications.find(x => x.id === btn.dataset.markGiven);
        if (m) {
          m.status = 'Given';
          const p = state.patients.find(x => x.id === m.patientId);
          if (p) p.timeline.unshift({ time: formatClock(), event: 'Medication given', details: `${m.name} ${m.dose} (${m.route})`, status: 'Given' });
          saveState();
          render();
          showToast(`${m.name} marked as Given.`);
        }
      }));
      const addMedBtn = document.getElementById('add-med-btn');
      if (addMedBtn) addMedBtn.addEventListener('click', openAddMedModal);

      // Reports
      document.querySelectorAll('[data-open-report]').forEach(btn => btn.addEventListener('click', () => {
        state.activePage = 'reports';
        state.reportPatientId = btn.dataset.openReport;
        render();
      }));
      const backRep = document.getElementById('back-to-reports');
      if (backRep) backRep.addEventListener('click', () => { state.reportPatientId = null; render(); });
      const printBtn = document.getElementById('print-report-btn');
      if (printBtn) printBtn.addEventListener('click', () => window.print());
      document.querySelectorAll('[data-download-report]').forEach(btn => btn.addEventListener('click', () => downloadPatientReport(btn.dataset.downloadReport)));
      document.querySelectorAll('[data-save-report-note]').forEach(btn => btn.addEventListener('click', () => {
        const p = state.patients.find(x => x.id === btn.dataset.saveReportNote);
        if (p) {
          p.doctorNote = document.getElementById('report-doctor-note').value;
          saveState();
          showToast("Doctor's note saved to report.");
        }
      }));

      // AI
      document.querySelectorAll('[data-ai-select]').forEach(el => el.addEventListener('click', () => { state.aiPatientId = el.dataset.aiSelect; render(); }));

      // Settings
      const nameForm = document.getElementById('settings-name-form');
      if (nameForm) nameForm.addEventListener('submit', e => {
        e.preventDefault();
        state.user.name = document.getElementById('settings-name-input').value.trim() || state.user.name;
        saveState();
        render();
        showToast('Profile name updated.');
      });
      document.querySelectorAll('[data-pick-avatar]').forEach(btn => btn.addEventListener('click', () => {
        state.user.avatarColor = btn.dataset.pickAvatar;
        state.user.avatarImg = '';
        saveState();
        render();
      }));
      const avUpload = document.getElementById('avatar-upload-input');
      if (avUpload) avUpload.addEventListener('change', e => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = ev => {
          state.user.avatarImg = ev.target.result;
          saveState();
          render();
          showToast('Profile photo uploaded.');
        };
        reader.readAsDataURL(file);
      });
      const saveAvBtn = document.getElementById('save-avatar-btn');
      if (saveAvBtn) saveAvBtn.addEventListener('click', () => { saveState(); showToast('Profile picture saved.'); });

      // Access denied ask doctor
      const askDoc = document.getElementById('ask-doctor-btn');
      if (askDoc) askDoc.addEventListener('click', () => showToast('Request sent to Dr. Ahmad abo elil for review.'));
    }

    // Boot
    window.addEventListener('load', () => {
      render();
      startLiveTicker();
    });
