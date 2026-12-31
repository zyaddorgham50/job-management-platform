/* Job Management Platform — portfolio demo.
   Vanilla JS, no dependencies. All data stays in this browser. */
(function () {
  'use strict';

  var STORE_KEY = 'zyd.jobman.v1';
  var STATUSES = [
    { id: 'applied', label: 'Applied' },
    { id: 'screening', label: 'Screening' },
    { id: 'interview', label: 'Interview' },
    { id: 'offer', label: 'Offer' },
    { id: 'rejected', label: 'Rejected' }
  ];

  var JOBS = [
    {
      id: 'j1', title: 'Frontend Developer (React)', company: 'Nile Byte', mark: 'NB', color: '#4f46e5',
      location: 'Cairo, Egypt', mode: 'Hybrid', type: 'Full-time', level: 'Junior',
      salary: '18,000 – 25,000 EGP / month', posted: 2,
      tags: ['React', 'JavaScript', 'Tailwind CSS', 'REST APIs'],
      summary: 'Build customer-facing dashboards for a logistics platform used by 40+ Egyptian retailers.',
      about: 'Nile Byte builds order and delivery tooling for retailers across Egypt. You will join a four-person frontend team working on the merchant dashboard and the driver app.',
      responsibilities: [
        'Ship new dashboard screens in React with Tailwind CSS',
        'Turn Figma designs into responsive, accessible components',
        'Connect screens to REST endpoints and handle loading and error states',
        'Review pull requests and keep the component library consistent'
      ],
      requirements: [
        '1+ year building interfaces with React and JavaScript',
        'Comfortable with hooks, props and component state',
        'Solid CSS and responsive layout skills',
        'Git and a habit of small, readable commits'
      ]
    },
    {
      id: 'j2', title: 'Junior React Developer', company: 'Cairo Stack', mark: 'CS', color: '#0f766e',
      location: 'Remote (Egypt)', mode: 'Remote', type: 'Full-time', level: 'Junior',
      salary: '15,000 – 20,000 EGP / month', posted: 4,
      tags: ['React', 'TypeScript', 'Git'],
      summary: 'Join a product team shipping a SaaS admin panel, with mentoring from two senior engineers.',
      about: 'Cairo Stack is a small product studio building back-office tools for clinics and schools. The team works fully remote and reviews every PR together.',
      responsibilities: [
        'Implement features from written specs and designs',
        'Write reusable components with clear props',
        'Fix bugs reported by support and reproduce them locally',
        'Take part in a daily 15-minute stand-up'
      ],
      requirements: [
        'Strong JavaScript fundamentals (arrays, objects, async)',
        'Some React experience from projects or work',
        'Willingness to learn TypeScript on the job',
        'A portfolio or GitHub with real projects'
      ]
    },
    {
      id: 'j3', title: 'Frontend Engineer (React)', company: 'MENA Labs', mark: 'ML', color: '#7c3aed',
      location: 'Remote (MENA)', mode: 'Remote', type: 'Full-time', level: 'Junior',
      salary: '$900 – $1,300 / month', posted: 6,
      tags: ['React', 'REST APIs', 'English'],
      summary: 'Work with a distributed team on a booking product used across the Gulf.',
      about: 'MENA Labs is a remote-first team of twelve building reservation software. Communication is in English, mostly written.',
      responsibilities: [
        'Build booking flows and calendar views in React',
        'Work from written tickets and post progress updates',
        'Pair with a senior engineer once a week',
        'Keep an eye on bundle size and page performance'
      ],
      requirements: [
        'React project experience you can show',
        'Comfortable reading and writing technical English',
        'Reliable internet and overlap with Gulf hours',
        'Bonus: experience with a charting or calendar library'
      ]
    },
    {
      id: 'j4', title: 'UI Developer', company: 'Delta Digital', mark: 'DD', color: '#b45309',
      location: 'Tanta, Egypt', mode: 'On-site', type: 'Full-time', level: 'Junior',
      salary: '12,000 – 16,000 EGP / month', posted: 8,
      tags: ['HTML', 'CSS', 'JavaScript'],
      summary: 'Turn marketing designs into fast landing pages for local brands.',
      about: 'Delta Digital is a six-person agency in Tanta building websites for shops, clinics and restaurants in the Delta.',
      responsibilities: [
        'Build responsive pages from Figma files',
        'Handle small animations and sliders',
        'Test pages on real phones before handover',
        'Keep a shared component snippets file up to date'
      ],
      requirements: [
        'Very good HTML and CSS, including flexbox and grid',
        'Enough JavaScript for menus, forms and sliders',
        'Care for pixel accuracy',
        'Able to work from the Tanta office'
      ]
    },
    {
      id: 'j5', title: 'React Developer', company: 'Suez Softworks', mark: 'SS', color: '#0369a1',
      location: 'Suez, Egypt', mode: 'On-site', type: 'Full-time', level: 'Junior',
      salary: '14,000 – 18,000 EGP / month', posted: 9,
      tags: ['React', 'Redux', 'REST APIs'],
      summary: 'Maintain and extend an internal ERP front end for a shipping group.',
      about: 'Suez Softworks builds and runs the software behind a shipping and customs group. The frontend team is three people.',
      responsibilities: [
        'Add modules to an existing React ERP',
        'Work with tables, filters and large forms',
        'Debug API responses with the backend team',
        'Write short release notes for each change'
      ],
      requirements: [
        'React and state management experience',
        'Comfortable with complex forms and validation',
        'Patient, detail-first approach to data-heavy screens',
        'Able to work from the Suez office'
      ]
    },
    {
      id: 'j6', title: 'Frontend Developer', company: 'Assiut Tech Hub', mark: 'AT', color: '#15803d',
      location: 'Assiut, Egypt', mode: 'On-site', type: 'Full-time', level: 'Junior',
      salary: '10,000 – 14,000 EGP / month', posted: 11,
      tags: ['React', 'JavaScript', 'Tailwind CSS'],
      summary: 'Build web apps for local businesses and an internal training platform.',
      about: 'Assiut Tech Hub is a small studio working with Upper Egypt businesses, and runs a training programme for junior developers.',
      responsibilities: [
        'Build and maintain client websites and small web apps',
        'Meet clients with the project lead and take notes',
        'Deploy sites and keep them updated',
        'Help train newcomers on the basics'
      ],
      requirements: [
        'React or plain JavaScript project experience',
        'Good CSS skills',
        'Based in or willing to move to Assiut',
        'Friendly, clear communication with clients'
      ]
    },
    {
      id: 'j7', title: 'Junior Frontend Developer', company: 'Fayoum Web Studio', mark: 'FW', color: '#be185d',
      location: 'Remote (Egypt)', mode: 'Remote', type: 'Part-time', level: 'Junior',
      salary: '8,000 – 12,000 EGP / month', posted: 13,
      tags: ['React', 'CSS', 'Part-time'],
      summary: 'Part-time frontend work on restaurant and shop sites, good alongside study.',
      about: 'Fayoum Web Studio builds menus and ordering pages for restaurants. Work is project-based and can fit around university.',
      responsibilities: [
        'Build menu and gallery pages from a template',
        'Adjust layouts for Arabic and English text',
        'Upload content for clients',
        'Fix small bugs after launch'
      ],
      requirements: [
        'Confident HTML, CSS and basic JavaScript',
        'Around 15–20 hours a week',
        'Able to join a short call twice a week',
        'Bonus: experience with Arabic RTL layouts'
      ]
    },
    {
      id: 'j8', title: 'Frontend Developer (E-commerce)', company: 'Bazaar Commerce', mark: 'BC', color: '#c2410c',
      location: 'Alexandria, Egypt', mode: 'Hybrid', type: 'Full-time', level: 'Junior',
      salary: '16,000 – 21,000 EGP / month', posted: 15,
      tags: ['React', 'REST APIs', 'Performance'],
      summary: 'Own product listing and checkout screens for a growing online store.',
      about: 'Bazaar Commerce runs a multi-brand store with around 60,000 monthly visitors. The team is rebuilding the storefront.',
      responsibilities: [
        'Build product listing, filters and cart screens',
        'Improve page speed on mid-range phones',
        'Track and fix conversion bugs with the product team',
        'Write component documentation'
      ],
      requirements: [
        'React experience with real users',
        'Understanding of core web vitals',
        'Comfortable with browser dev tools',
        'Alexandria-based or able to commute two days a week'
      ]
    },
    {
      id: 'j9', title: 'Frontend Developer (Dashboards)', company: 'DataNile Analytics', mark: 'DN', color: '#4338ca',
      location: 'Remote (MENA)', mode: 'Remote', type: 'Contract', level: 'Junior',
      salary: '$700 – $1,000 / month', posted: 17,
      tags: ['React', 'Charts', 'TypeScript'],
      summary: 'Six-month contract building analytics screens for a data product.',
      about: 'DataNile Analytics turns spreadsheet data into dashboards for retailers. This is a contract role with a possible extension.',
      responsibilities: [
        'Build chart and table screens from a design system',
        'Handle empty, loading and error states properly',
        'Keep components small and testable',
        'Join a weekly planning call in English'
      ],
      requirements: [
        'React and data-fetching experience',
        'Comfortable with a charting library',
        'Available for at least six months',
        'Clear written English'
      ]
    },
    {
      id: 'j10', title: 'Web Developer', company: 'Smart Clinic Systems', mark: 'SC', color: '#0d9488',
      location: 'Cairo, Egypt', mode: 'On-site', type: 'Full-time', level: 'Junior',
      salary: '15,000 – 19,000 EGP / month', posted: 19,
      tags: ['JavaScript', 'REST APIs', 'Forms'],
      summary: 'Build booking and patient-record screens for clinics across Cairo.',
      about: 'Smart Clinic Systems makes booking software used by around 200 clinics. You would work with two other frontend developers.',
      responsibilities: [
        'Build booking, patient and invoice screens',
        'Wire forms to REST endpoints with validation',
        'Support Arabic and English interfaces',
        'Test on tablets used at reception desks'
      ],
      requirements: [
        'Strong JavaScript and DOM skills',
        'Experience with forms and validation',
        'Attention to detail with dates, numbers and names',
        'Cairo-based'
      ]
    },
    {
      id: 'j11', title: 'Junior Frontend Developer', company: 'EduSpark', mark: 'ES', color: '#9333ea',
      location: 'Remote (Egypt)', mode: 'Remote', type: 'Full-time', level: 'Junior',
      salary: '9,000 – 13,000 EGP / month', posted: 21,
      tags: ['React', 'JavaScript', 'Learning'],
      summary: 'Build lesson and quiz screens for an online learning platform.',
      about: 'EduSpark builds courses for school students in Egypt and the Gulf. The team is five people and reviews code daily.',
      responsibilities: [
        'Build lesson player and quiz screens',
        'Improve accessibility and keyboard support',
        'Fix issues reported by teachers',
        'Write short notes on what you shipped each week'
      ],
      requirements: [
        'React basics and solid JavaScript',
        'Willingness to learn from code review',
        'Good Arabic writing for UI copy',
        'Stable internet for daily calls'
      ]
    },
    {
      id: 'j12', title: 'Frontend Developer — Design Systems', company: 'Pixel Forge', mark: 'PF', color: '#1d4ed8',
      location: 'Remote (Worldwide)', mode: 'Remote', type: 'Contract', level: 'Junior',
      salary: '$800 – $1,100 / month', posted: 24,
      tags: ['React', 'CSS', 'Accessibility'],
      summary: 'Help maintain a component library used by four product teams.',
      about: 'Pixel Forge is a design-engineering studio that maintains component libraries for SaaS clients.',
      responsibilities: [
        'Turn design tokens into reusable components',
        'Document props and usage examples',
        'Check components with a keyboard and a screen reader',
        'Review accessibility issues reported by clients'
      ],
      requirements: [
        'Strong CSS and component API design sense',
        'Some accessibility knowledge',
        'Comfortable in English',
        'Able to overlap with European mornings'
      ]
    }
  ];

  /* ---------- storage ---------- */
  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return { applications: [], saved: [], profile: {} };
      var data = JSON.parse(raw);
      return {
        applications: Array.isArray(data.applications) ? data.applications : [],
        saved: Array.isArray(data.saved) ? data.saved : [],
        profile: data.profile && typeof data.profile === 'object' ? data.profile : {}
      };
    } catch (e) {
      return { applications: [], saved: [], profile: {} };
    }
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* storage full or blocked */ }
  }

  var state = load();
  var ui = { query: '', type: 'all', savedOnly: false, sort: 'newest' };

  /* ---------- helpers ---------- */
  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function jobById(id) {
    for (var i = 0; i < JOBS.length; i++) if (JOBS[i].id === id) return JOBS[i];
    return null;
  }
  function appFor(jobId) {
    for (var i = 0; i < state.applications.length; i++) {
      if (state.applications[i].jobId === jobId) return state.applications[i];
    }
    return null;
  }
  function isSaved(id) { return state.saved.indexOf(id) !== -1; }
  function daysAgo(n) {
    var d = new Date();
    d.setDate(d.getDate() - n);
    return d.toISOString();
  }
  function relDate(iso) {
    var diff = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
    if (diff <= 0) return 'today';
    if (diff === 1) return 'yesterday';
    if (diff < 7) return diff + ' days ago';
    if (diff < 30) { var wk = Math.floor(diff / 7); return wk + (wk === 1 ? ' week ago' : ' weeks ago'); }
    return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  }
  function moneyish(text) { return esc(text); }
  function initials(name) {
    var parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'ZD';
    return (parts[0][0] + (parts[1] ? parts[1][0] : '')).toUpperCase();
  }

  function toast(message) {
    var box = document.getElementById('toasts');
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    box.appendChild(el);
    setTimeout(function () {
      el.style.opacity = '0';
      el.style.transition = 'opacity .2s';
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 220);
    }, 2600);
  }


  /* ---------- view: jobs list ---------- */
  function jobCard(job) {
    var applied = appFor(job.id);
    var saved = isSaved(job.id);
    return '' +
      '<article class="job-card">' +
        '<div class="job-logo" style="background:' + esc(job.color) + '" aria-hidden="true">' + esc(job.mark) + '</div>' +
        '<div class="job-main">' +
          '<h2 class="job-title"><a href="#/job/' + esc(job.id) + '">' + esc(job.title) + '</a></h2>' +
          '<div class="job-sub">' +
            '<span>' + esc(job.company) + '</span><span class="dot"></span>' +
            '<span>' + esc(job.location) + '</span><span class="dot"></span>' +
            '<span>' + esc(job.type) + '</span>' +
            (applied ? '<span class="dot"></span><span class="tag" style="background:var(--ok-soft);border-color:#cdeade;color:#047857">' + esc(statusLabel(applied.status)) + '</span>' : '') +
          '</div>' +
          '<div class="tags">' +
            '<span class="tag ' + (job.mode === 'Remote' ? 'tag-remote' : '') + '">' + esc(job.mode) + '</span>' +
            job.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') +
          '</div>' +
        '</div>' +
        '<div class="job-side">' +
          '<span class="salary">' + esc(job.salary) + '</span>' +
          '<span class="posted">Posted ' + relDate(daysAgo(job.posted)) + '</span>' +
          '<button class="save-btn" type="button" data-save="' + esc(job.id) + '" aria-pressed="' + (saved ? 'true' : 'false') + '" aria-label="' + (saved ? 'Remove from saved' : 'Save job') + '">' +
            '<svg viewBox="0 0 24 24" width="16" height="16" fill="' + (saved ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>' +
          '</button>' +
        '</div>' +
      '</article>';
  }

  function statusLabel(id) {
    for (var i = 0; i < STATUSES.length; i++) if (STATUSES[i].id === id) return STATUSES[i].label;
    return 'Applied';
  }

  function filteredJobs() {
    var q = ui.query.trim().toLowerCase();
    var list = JOBS.filter(function (job) {
      if (ui.savedOnly && !isSaved(job.id)) return false;
      if (ui.type !== 'all') {
        if (ui.type === 'remote' && job.mode !== 'Remote') return false;
        if (ui.type !== 'remote' && job.type !== ui.type) return false;
      }
      if (!q) return true;
      var hay = [job.title, job.company, job.location, job.mode, job.type, job.level].concat(job.tags).join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    if (ui.sort === 'newest') list.sort(function (a, b) { return a.posted - b.posted; });
    if (ui.sort === 'salary') list.sort(function (a, b) { return salaryTop(b) - salaryTop(a); });
    if (ui.sort === 'company') list.sort(function (a, b) { return a.company.localeCompare(b.company); });
    return list;
  }
  function salaryTop(job) {
    var nums = String(job.salary).replace(/,/g, '').match(/\d+/g);
    if (!nums) return 0;
    return parseInt(nums[nums.length - 1], 10);
  }

  function renderJobs() {
    var list = filteredJobs();
    var types = [
      { id: 'all', label: 'All jobs' },
      { id: 'remote', label: 'Remote' },
      { id: 'Full-time', label: 'Full-time' },
      { id: 'Part-time', label: 'Part-time' },
      { id: 'Contract', label: 'Contract' },
      { id: 'saved', label: 'Saved' }
    ];
    var chips = types.map(function (t) {
      var active = t.id === 'saved' ? ui.savedOnly : (ui.type === t.id && !ui.savedOnly);
      return '<button class="chip" type="button" data-filter="' + esc(t.id) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' + esc(t.label) + '</button>';
    }).join('');

    return '' +
      '<div class="page-head">' +
        '<div><h1>Find your next frontend role</h1>' +
        '<p>' + JOBS.length + ' open roles · sample listings for this demo</p></div>' +
        '<div class="spacer"></div>' +
      '</div>' +
      '<div class="toolbar">' +
        '<div class="search">' +
          '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
          '<input id="q" type="search" placeholder="Search title, company or skill" value="' + esc(ui.query) + '" aria-label="Search jobs" />' +
        '</div>' +
        '<select class="select" id="sort" aria-label="Sort jobs">' +
          '<option value="newest"' + (ui.sort === 'newest' ? ' selected' : '') + '>Newest first</option>' +
          '<option value="salary"' + (ui.sort === 'salary' ? ' selected' : '') + '>Highest salary</option>' +
          '<option value="company"' + (ui.sort === 'company' ? ' selected' : '') + '>Company A–Z</option>' +
        '</select>' +
      '</div>' +
      '<div class="chips">' + chips + '</div>' +
      '<p class="result-line">' + list.length + ' job' + (list.length === 1 ? '' : 's') + (ui.query ? ' matching “' + esc(ui.query) + '”' : '') + '</p>' +
      (list.length
        ? '<div class="jobs">' + list.map(jobCard).join('') + '</div>'
        : '<div class="empty"><h3>No jobs match those filters</h3><p>Try a different keyword, or clear the filters.</p>' +
          '<p style="margin-top:14px"><button class="btn" type="button" data-reset>Clear filters</button></p></div>');
  }

  /* ---------- view: job detail ---------- */
  function renderDetail(id) {
    var job = jobById(id);
    if (!job) {
      return '<div class="empty"><h3>Job not found</h3><p>This listing may have moved.</p>' +
        '<p style="margin-top:14px"><a class="btn" href="#/">Back to jobs</a></p></div>';
    }
    var applied = appFor(job.id);
    var saved = isSaved(job.id);
    return '' +
      '<a class="back" href="#/">' +
        '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>' +
        'All jobs</a>' +
      '<article class="detail">' +
        '<div class="detail-head">' +
          '<div class="job-logo" style="background:' + esc(job.color) + '" aria-hidden="true">' + esc(job.mark) + '</div>' +
          '<div style="min-width:0;flex:1">' +
            '<h1>' + esc(job.title) + '</h1>' +
            '<div class="job-sub"><span>' + esc(job.company) + '</span><span class="dot"></span><span>' + esc(job.location) + '</span><span class="dot"></span><span>' + esc(job.mode) + '</span></div>' +
            '<div class="detail-meta">' +
              '<span><strong>' + esc(job.salary) + '</strong></span>' +
              '<span>' + esc(job.type) + ' · ' + esc(job.level) + '</span>' +
              '<span>Posted ' + relDate(daysAgo(job.posted)) + '</span>' +
            '</div>' +
            '<div class="detail-actions">' +
              (applied
                ? '<span class="applied-note">Applied · ' + esc(statusLabel(applied.status)) + ' — track it in <a href="#/applications">My Applications</a></span>'
                : '<button class="btn btn-primary" type="button" data-apply="' + esc(job.id) + '">Apply now</button>') +
              '<button class="btn" type="button" data-save="' + esc(job.id) + '" aria-pressed="' + (saved ? 'true' : 'false') + '">' + (saved ? 'Saved' : 'Save job') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="detail-body">' +
          '<section><h2>About the role</h2><p style="color:var(--ink-2)">' + esc(job.summary) + '</p>' +
            '<p style="color:var(--ink-2);margin-top:8px">' + esc(job.about) + '</p></section>' +
          '<section><h2>What you will do</h2><ul>' + job.responsibilities.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul></section>' +
          '<section><h2>What they are looking for</h2><ul>' + job.requirements.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul></section>' +
          '<section><h2>Skills</h2><div class="tags">' +
            '<span class="tag ' + (job.mode === 'Remote' ? 'tag-remote' : '') + '">' + esc(job.mode) + '</span>' +
            job.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div></section>' +
        '</div>' +
      '</article>';
  }

  /* ---------- modal ---------- */
  function openModal(html) {
    var root = document.getElementById('modalRoot');
    root.innerHTML = '<div class="modal" role="dialog" aria-modal="true">' + html + '</div>';
    root.hidden = false;
    document.body.style.overflow = 'hidden';
    var first = root.querySelector('input, textarea, button');
    if (first) first.focus();
  }
  function closeModal() {
    var root = document.getElementById('modalRoot');
    root.hidden = true;
    root.innerHTML = '';
    document.body.style.overflow = '';
  }

  function openApply(jobId) {
    var job = jobById(jobId);
    if (!job) return;
    var p = state.profile || {};
    openModal(
      '<div class="modal-head">' +
        '<div><h2>Apply — ' + esc(job.title) + '</h2><p>' + esc(job.company) + ' · ' + esc(job.location) + '</p></div>' +
        '<button class="close-btn" type="button" data-close aria-label="Close">&times;</button>' +
      '</div>' +
      '<form class="modal-body" id="applyForm" novalidate>' +
        '<div class="grid-2">' +
          '<div class="field"><label for="f-name">Full name</label><input id="f-name" name="name" value="' + esc(p.name || 'Zyad Dorgham') + '" required /></div>' +
          '<div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" value="' + esc(p.email || '') + '" placeholder="you@example.com" required /></div>' +
        '</div>' +
        '<div class="grid-2">' +
          '<div class="field"><label for="f-phone">Phone</label><input id="f-phone" name="phone" value="' + esc(p.phone || '') + '" placeholder="+20 1xx xxx xxxx" /></div>' +
          '<div class="field"><label for="f-link">Portfolio or GitHub</label><input id="f-link" name="link" value="' + esc(p.link || '') + '" placeholder="https://" /></div>' +
        '</div>' +
        '<div class="field"><label for="f-note">Short note to the employer</label>' +
          '<textarea id="f-note" name="note" maxlength="600" placeholder="Two or three lines about why you fit this role."></textarea>' +
          '<span class="hint">Optional. Kept in this browser with the application.</span></div>' +
        '<div class="field" id="applyErr" hidden><span class="err"></span></div>' +
      '</form>' +
      '<div class="modal-foot">' +
        '<button class="btn" type="button" data-close>Cancel</button>' +
        '<button class="btn btn-primary" type="submit" form="applyForm">Submit application</button>' +
      '</div>'
    );
  }

  function submitApply(form) {
    var data = new FormData(form);
    var name = String(data.get('name') || '').trim();
    var email = String(data.get('email') || '').trim();
    var errBox = document.getElementById('applyErr');
    var err = errBox.querySelector('.err');
    var message = '';
    if (!name) message = 'Please add your name.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) message = 'That email address does not look right.';
    if (message) {
      err.textContent = message;
      errBox.hidden = false;
      return;
    }
    errBox.hidden = true;
    var jobId = form.dataset.jobId || currentApplyJob;
    var job = jobById(jobId);
    state.profile = {
      name: name, email: email,
      phone: String(data.get('phone') || '').trim(),
      link: String(data.get('link') || '').trim()
    };
    var now = new Date().toISOString();
    state.applications.unshift({
      id: 'a' + Date.now(),
      jobId: jobId,
      status: 'applied',
      appliedAt: now,
      updatedAt: now,
      note: String(data.get('note') || '').trim(),
      contact: { name: name, email: email, phone: state.profile.phone, link: state.profile.link }
    });
    save();
    closeModal();
    toast('Application sent to ' + (job ? job.company : 'the employer') + ' — tracked in My Applications');
    render();
  }
  var currentApplyJob = null;

  /* ---------- view: applications ---------- */
  function renderApplications() {
    if (!state.applications.length) {
      return '<div class="page-head"><div><h1>My Applications</h1><p>Every role you apply to lands here.</p></div></div>' +
        '<div class="empty"><h3>No applications yet</h3><p>Open a job and press “Apply now” — it will show up on this board.</p>' +
        '<p style="margin-top:14px"><a class="btn btn-primary" href="#/">Browse jobs</a></p></div>';
    }
    var cols = STATUSES.map(function (s) {
      var items = state.applications.filter(function (a) { return a.status === s.id; });
      var cards = items.map(function (a) {
        var job = jobById(a.jobId);
        var title = job ? job.title : 'Role no longer listed';
        var company = job ? job.company : '';
        var options = STATUSES.map(function (o) {
          return '<option value="' + esc(o.id) + '"' + (o.id === a.status ? ' selected' : '') + '>' + esc(o.label) + '</option>';
        }).join('');
        return '<div class="app-card">' +
            '<h4>' + esc(title) + '</h4>' +
            '<div class="co">' + esc(company) + '</div>' +
            '<div class="when">Applied ' + relDate(a.appliedAt) + '</div>' +
            '<label class="visually-hidden" style="position:absolute;left:-9999px" for="st-' + esc(a.id) + '">Status</label>' +
            '<select id="st-' + esc(a.id) + '" data-status="' + esc(a.id) + '">' + options + '</select>' +
            '<div class="row">' +
              (job ? '<a class="icon-btn" href="#/job/' + esc(job.id) + '" style="text-decoration:none">View job</a>' : '') +
              '<button class="icon-btn" type="button" data-remove="' + esc(a.id) + '">Remove</button>' +
            '</div>' +
          '</div>';
      }).join('');
      return '<section class="col">' +
          '<div class="col-head"><h3>' + esc(s.label) + '</h3><span class="col-count">' + items.length + '</span></div>' +
          (cards || '<p style="font-size:12.5px;color:var(--muted);padding:2px 4px">Nothing here yet.</p>') +
        '</section>';
    }).join('');

    return '<div class="page-head"><div><h1>My Applications</h1>' +
        '<p>' + state.applications.length + ' tracked · move a card by changing its status</p></div>' +
        '<div class="spacer"></div><a class="btn" href="#/">Find more jobs</a></div>' +
      '<div class="board">' + cols + '</div>';
  }

  /* ---------- view: dashboard ---------- */
  function renderDashboard() {
    var total = state.applications.length;
    var count = {};
    STATUSES.forEach(function (s) { count[s.id] = 0; });
    state.applications.forEach(function (a) { if (count[a.status] != null) count[a.status]++; });
    var active = total - count.rejected;
    var responded = count.screening + count.interview + count.offer;
    var rate = total ? Math.round((responded / total) * 100) : 0;
    var savedCount = state.saved.length;
    var maxFunnel = Math.max(total, 1);

    var stats = '' +
      stat('Applications', total, 'all time') +
      stat('Active', active, 'still in play') +
      stat('Interviews', count.interview, 'scheduled') +
      stat('Response rate', rate + '%', responded + ' replied of ' + total);

    var funnel = STATUSES.map(function (s) {
      var width = Math.round((count[s.id] / maxFunnel) * 100);
      return '<div class="funnel-row"><span>' + esc(s.label) + '</span>' +
        '<div class="bar"><span style="width:' + width + '%' + (s.id === 'rejected' ? ';background:#cbd5e1' : '') + '"></span></div>' +
        '<b>' + count[s.id] + '</b></div>';
    }).join('');

    var recent = state.applications.slice().sort(function (a, b) {
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    }).slice(0, 6);
    var feed = recent.length ? recent.map(function (a) {
      var job = jobById(a.jobId);
      return '<div class="feed-item"><span class="feed-dot" style="background:' + statusColor(a.status) + '"></span>' +
        '<div><div><strong>' + esc(job ? job.title : 'Role') + '</strong> — ' + esc(statusLabel(a.status)) + '</div>' +
        '<div class="t">' + esc(job ? job.company : '') + ' · ' + relDate(a.updatedAt) + '</div></div></div>';
    }).join('') : '<p style="color:var(--muted);font-size:13.5px">No activity yet. Apply to a job to start the tracker.</p>';

    var skillCounts = {};
    JOBS.forEach(function (j) { j.tags.forEach(function (t) { skillCounts[t] = (skillCounts[t] || 0) + 1; }); });
    var topSkills = Object.keys(skillCounts).sort(function (a, b) { return skillCounts[b] - skillCounts[a]; }).slice(0, 8);
    var skills = topSkills.map(function (t) {
      return '<span class="tag">' + esc(t) + ' <strong style="color:var(--muted)">' + skillCounts[t] + '</strong></span>';
    }).join('');

    return '<div class="page-head"><div><h1>Dashboard</h1><p>How your search is going.</p></div></div>' +
      '<div class="stats">' + stats + '</div>' +
      '<div class="panels">' +
        '<section class="panel"><h2>Pipeline</h2><div class="funnel">' + funnel + '</div>' +
          '<p style="margin-top:14px;font-size:13px;color:var(--muted)">' + savedCount + ' saved job' + (savedCount === 1 ? '' : 's') + ' waiting.</p></section>' +
        '<section class="panel"><h2>Recent activity</h2><div class="feed">' + feed + '</div></section>' +
      '</div>' +
      '<section class="panel" style="margin-top:14px"><h2>Skills most asked for in these listings</h2><div class="skills">' + skills + '</div></section>';
  }
  function stat(k, v, s) {
    return '<div class="stat"><div class="k">' + esc(k) + '</div><div class="v">' + esc(v) + '</div><div class="s">' + esc(s) + '</div></div>';
  }
  function statusColor(id) {
    return { applied: '#6366f1', screening: '#0ea5e9', interview: '#f59e0b', offer: '#10b981', rejected: '#cbd5e1' }[id] || '#6366f1';
  }

  /* ---------- profile ---------- */
  function openProfile() {
    var p = state.profile || {};
    openModal(
      '<div class="modal-head"><div><h2>Your details</h2><p>Used to prefill applications in this browser.</p></div>' +
      '<button class="close-btn" type="button" data-close aria-label="Close">&times;</button></div>' +
      '<form class="modal-body" id="profileForm">' +
        '<div class="field"><label for="p-name">Full name</label><input id="p-name" name="name" value="' + esc(p.name || '') + '" /></div>' +
        '<div class="field"><label for="p-email">Email</label><input id="p-email" name="email" type="email" value="' + esc(p.email || '') + '" /></div>' +
        '<div class="grid-2">' +
          '<div class="field"><label for="p-phone">Phone</label><input id="p-phone" name="phone" value="' + esc(p.phone || '') + '" /></div>' +
          '<div class="field"><label for="p-link">Portfolio / GitHub</label><input id="p-link" name="link" value="' + esc(p.link || '') + '" /></div>' +
        '</div>' +
      '</form>' +
      '<div class="modal-foot"><button class="btn" type="button" data-close>Cancel</button>' +
      '<button class="btn btn-primary" type="submit" form="profileForm">Save details</button></div>'
    );
  }

  /* ---------- router ---------- */
  var main = document.getElementById('main');

  function route() {
    var hash = location.hash.replace(/^#\/?/, '');
    var parts = hash.split('/').filter(Boolean);
    var view = 'jobs';
    var html = '';
    if (parts[0] === 'applications') { view = 'applications'; html = renderApplications(); }
    else if (parts[0] === 'dashboard') { view = 'dashboard'; html = renderDashboard(); }
    else if (parts[0] === 'job' && parts[1]) { view = 'jobs'; html = renderDetail(parts[1]); }
    else { html = renderJobs(); }

    main.innerHTML = html;
    var links = document.querySelectorAll('[data-nav]');
    for (var i = 0; i < links.length; i++) {
      if (links[i].getAttribute('data-nav') === view) links[i].setAttribute('aria-current', 'page');
      else links[i].removeAttribute('aria-current');
    }
    var badge = document.getElementById('appCount');
    if (state.applications.length) { badge.hidden = false; badge.textContent = String(state.applications.length); }
    else { badge.hidden = true; }
    window.scrollTo(0, 0);
  }

  function render() { route(); }

  /* ---------- events ---------- */
  document.addEventListener('click', function (event) {
    var target = event.target.closest ? event.target.closest('[data-save],[data-apply],[data-filter],[data-reset],[data-close],[data-remove]') : null;
    if (!target) return;

    if (target.hasAttribute('data-close')) { closeModal(); return; }

    if (target.hasAttribute('data-save')) {
      var id = target.getAttribute('data-save');
      var idx = state.saved.indexOf(id);
      if (idx === -1) { state.saved.push(id); toast('Job saved'); }
      else { state.saved.splice(idx, 1); toast('Removed from saved'); }
      save(); render();
      return;
    }
    if (target.hasAttribute('data-apply')) {
      currentApplyJob = target.getAttribute('data-apply');
      openApply(currentApplyJob);
      return;
    }
    if (target.hasAttribute('data-filter')) {
      var f = target.getAttribute('data-filter');
      if (f === 'saved') { ui.savedOnly = !ui.savedOnly; }
      else { ui.type = f; ui.savedOnly = false; }
      render();
      return;
    }
    if (target.hasAttribute('data-reset')) {
      ui.query = ''; ui.type = 'all'; ui.savedOnly = false; render(); return;
    }
    if (target.hasAttribute('data-remove')) {
      var rid = target.getAttribute('data-remove');
      state.applications = state.applications.filter(function (a) { return a.id !== rid; });
      save(); render(); toast('Application removed');
      return;
    }
  });

  document.addEventListener('input', function (event) {
    if (event.target && event.target.id === 'q') {
      ui.query = event.target.value;
      var list = filteredJobs();
      var jobsBox = main.querySelector('.jobs') || main.querySelector('.empty');
      var line = main.querySelector('.result-line');
      if (line) line.textContent = list.length + ' job' + (list.length === 1 ? '' : 's') + (ui.query ? ' matching “' + ui.query + '”' : '');
      if (jobsBox) {
        if (list.length) {
          jobsBox.outerHTML = '<div class="jobs">' + list.map(jobCard).join('') + '</div>';
        } else {
          jobsBox.outerHTML = '<div class="empty"><h3>No jobs match that search</h3><p>Try a different keyword.</p></div>';
        }
      }
    }
  });

  document.addEventListener('change', function (event) {
    var t = event.target;
    if (t.id === 'sort') { ui.sort = t.value; render(); }
    if (t.hasAttribute && t.hasAttribute('data-status')) {
      var appId = t.getAttribute('data-status');
      state.applications.forEach(function (a) {
        if (a.id === appId) { a.status = t.value; a.updatedAt = new Date().toISOString(); }
      });
      save(); render();
      toast('Moved to ' + statusLabel(t.value));
    }
  });

  document.addEventListener('submit', function (event) {
    if (event.target.id === 'applyForm') { event.preventDefault(); submitApply(event.target); }
    if (event.target.id === 'profileForm') {
      event.preventDefault();
      var fd = new FormData(event.target);
      state.profile = {
        name: String(fd.get('name') || '').trim(),
        email: String(fd.get('email') || '').trim(),
        phone: String(fd.get('phone') || '').trim(),
        link: String(fd.get('link') || '').trim()
      };
      save(); closeModal(); toast('Details saved');
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      var root = document.getElementById('modalRoot');
      if (root && !root.hidden) closeModal();
    }
  });

  document.getElementById('profileBtn').addEventListener('click', openProfile);
  document.getElementById('modalRoot').addEventListener('click', function (event) {
    if (event.target.id === 'modalRoot') closeModal();
  });

  window.addEventListener('hashchange', route);
  if (!location.hash) location.replace('#/');
  route();
})();
