import type { Project } from '@/types/project.types'

export const projectsData: Project[] = [
  {
    slug: 'school-van-tracking',
    title: 'School Van Tracking System',
    tagline: 'Real-time GPS fleet & student safety platform for parents, drivers, and schools.',
    category: 'mobile',
    featured: true,
    year: '2025',
    status: 'Production',
    role: 'Lead Mobile & Full-Stack Engineer — Architected Flutter Driver/Parent apps, Clean Architecture layers, Firebase Firestore/Realtime streams, and Node.js geofence notification triggers.',
    summary:
      'A multi-role real-time transportation platform enabling parents to track school vans live on an interactive map, receive geofenced pickup/drop-off alerts, and giving drivers structured route checklists.',
    problem:
      'Parents face daily uncertainty around school van arrival times, route delays, and student boarding confirmation, while school coordinators lack centralized live telemetry.',
    solution:
      'Engineered dedicated Flutter mobile workflows backed by throttled GPS streams, geofenced arrival alerts, offline-resilient boarding logs, and instant Firebase Cloud Messaging push notifications.',
    architecture: {
      pattern: 'Clean Architecture + MVVM',
      summary:
        'Strict separation between Presentation (ViewModels & reactive map widgets), Domain (UseCases & Entities), and Data (Repositories for Firestore, Geolocation, and FCM).',
      layers: [
        {
          name: 'Presentation Layer',
          responsibility: 'Map rendering, live marker interpolation, role-scoped UI states, and trip status controls.',
          stack: ['Flutter', 'Dart', 'MVVM / Provider', 'Google Maps SDK'],
        },
        {
          name: 'Domain Layer',
          responsibility: 'Pure Dart entities (Van, RouteStop, TripEvent) and use cases (StreamVanLocation, TriggerGeofenceAlert).',
          stack: ['Dart UseCases', 'Typed Failures', 'Value Objects'],
        },
        {
          name: 'Data & Realtime Layer',
          responsibility: 'Background GPS throttling, Firestore trip persistence, and push notification dispatch.',
          stack: ['Firebase Auth', 'Cloud Firestore', 'Node.js Worker', 'FCM'],
        },
      ],
      frontend:
        'Flutter mobile clients using feature-first folders, reactive ChangeNotifier/Provider ViewModels, and lifecycle-aware map controllers.',
      backend:
        'Firebase Auth + Cloud Firestore for real-time telemetry paired with lightweight Node.js REST/webhook workers for FCM geofence notifications.',
      authFlow:
        'Firebase Auth phone/email verification issuing custom role claims (parent, driver, admin) verified inside Firestore Security Rules.',
      stateManagement:
        'MVVM ViewModels expose immutable view states (idle, tracking, offline, error) via reactive streams without leaking SDK types into widgets.',
      errorHandling:
        'Repository calls map platform/network exceptions into typed Failure objects so UI layers show clear retry prompts instead of silent crashes.',
      deployment:
        'Android/iOS mobile builds paired with Firebase-managed real-time infrastructure and containerized Node.js notification triggers.',
    },
    features: [
      'Live GPS marker tracking with smooth coordinate interpolation',
      'Role-based workspaces for Parents, Drivers, and School Fleet Admins',
      'Automated geofence alerts when the van enters pickup radius',
      'Student boarding & drop-off confirmation timeline with timestamps',
      'Battery-aware location sampling and offline network reconnect recovery',
    ],
    technologies: ['Flutter', 'Dart', 'Firebase', 'Node.js', 'REST APIs', 'Clean Architecture', 'MVVM'],
    databaseDesign: {
      engine: 'Cloud Firestore + Realtime Location Nodes',
      overview:
        'Splits high-frequency telemetry (van coordinates) from relational trip/student records to minimize document read costs and enforce strict role rules.',
      tables: [
        {
          name: 'vans',
          purpose: 'Stores vehicle metadata, assigned driver, and latest active trip pointer.',
          columns: [
            { name: 'id', type: 'string (PK)', notes: 'Unique van identifier' },
            { name: 'driverId', type: 'string (FK)', notes: 'References users/{uid}' },
            { name: 'routeId', type: 'string (FK)', notes: 'Active morning/afternoon route' },
            { name: 'liveLatLng', type: 'GeoPoint', notes: 'Throttled latest coordinate' },
          ],
        },
        {
          name: 'trips',
          purpose: 'Tracks daily trip lifecycle, start/end timestamps, and boarding events.',
          columns: [
            { name: 'tripId', type: 'string (PK)', notes: 'Composite date + vanId' },
            { name: 'status', type: 'enum', notes: 'scheduled | active | completed' },
            { name: 'boardedStudentIds', type: 'string[]', notes: 'Verified pickup confirmations' },
          ],
        },
      ],
    },
    apiArchitecture: {
      overview: 'REST endpoints coordinate geofence notification triggers and fleet trip summaries alongside Firestore realtime streams.',
      endpoints: [
        { method: 'POST', path: '/api/trips/start', purpose: 'Initializes active driver trip and notifies subscribed parents' },
        { method: 'POST', path: '/api/trips/boarding', purpose: 'Records verified student pickup/drop-off event' },
        { method: 'POST', path: '/api/notifications/geofence', purpose: 'Dispatches FCM proximity alert on stop approach' },
      ],
    },
    securityConsiderations: [
      'Firestore Security Rules scope parent queries strictly to their assigned vanId and linked student IDs.',
      'Driver location write endpoints verify authenticated UID ownership against the active vehicle assignment.',
      'No FCM server keys or admin credentials embedded inside mobile client builds.',
    ],
    performanceConsiderations: [
      'Distance-filter GPS throttling (minimum coordinate delta) prevents excessive battery drain and redundant Firestore writes.',
      'Map markers update via lightweight coordinate interpolation without rebuilding entire widget trees.',
    ],
    challenges: [
      {
        title: 'High-Frequency GPS Battery Drain & Marker Jitter',
        problem: 'Continuous raw GPS polling drained driver devices and caused erratic marker jumps on parent maps.',
        resolution:
          'Implemented distance-filter throttling, coordinate smoothing, and lifecycle-aware stream pausing when trips end.',
      },
      {
        title: 'Intermittent Cellular Coverage on Suburban Routes',
        problem: 'Dead cellular zones risked dropping student boarding updates.',
        resolution:
          'Enabled Firestore offline persistence and timestamped idempotent event reconciliation upon network reconnect.',
      },
    ],
    engineeringDecisions: [
      {
        decision: 'Separated live telemetry nodes from historical trip logs',
        rationale: 'Prevents high-frequency GPS writes from triggering unnecessary reads on static student/route documents.',
      },
      {
        decision: 'Adopted Clean Architecture interfaces around LocationService',
        rationale: 'Allows deterministic unit testing of trip ViewModels using mock coordinate streams without physical GPS hardware.',
      },
    ],
    implementationDetails: [
      'Abstracted LocationService behind a domain interface for deterministic ViewModel testing.',
      'Scoped parent read streams to assigned trip IDs via Firestore rules.',
    ],
    outcomes: [
      'Delivered unified Parent, Driver, and Admin workflows from a modular Clean Architecture Flutter codebase.',
      'Eliminated UI-to-Firebase coupling, keeping domain logic independently testable.',
    ],
    metrics: [
      { label: 'Architecture', value: 'Clean + MVVM' },
      { label: 'User Portals', value: '3 Role Views' },
      { label: 'Offline Sync', value: 'Resilient Queue' },
    ],
    screenshots: [
      {
        src: '/images/projects/school-van-tracking.svg',
        alt: 'School Van Tracking mobile map and live route overview',
        caption: 'Live Parent Map & Geofence ETA Timeline',
        aspect: 'mobile',
      },
    ],
    githubUrl: 'https://github.com/MEhsan1237',
    accentFrom: '#7C3AED',
    accentTo: '#3B82F6',
  },
  {
    slug: 'resume-maker',
    title: 'Resume Maker Application',
    tagline: 'ATS-friendly interactive resume builder with live preview and vector PDF export.',
    category: 'mobile',
    featured: true,
    year: '2025',
    status: 'Production',
    role: 'Flutter & Product Architect — Designed reactive CV schema, multi-template vector PDF rendering engine, and offline-first draft sync.',
    summary:
      'A cross-platform Resume Maker enabling engineers and job seekers to craft structured, recruiter-ready CVs with instant template switching, section reordering, and selectable vector PDF export.',
    problem:
      'General word processors break spacing whenever users adjust bullet points, while many online builders gate basic PDF downloads or output non-parseable rasterized files.',
    solution:
      'Decoupled structured CV data models from presentation templates, allowing instant switching between Classic, Modern, and Technical layouts with deterministic vector PDF generation.',
    architecture: {
      pattern: 'MVVM + Template Strategy Pattern',
      summary:
        'Each resume is stored as a strongly typed schema; template renderers consume immutable CV models to draw both live UI previews and printable vector PDFs.',
      layers: [
        {
          name: 'Editor & Preview UI',
          responsibility: 'Multi-step section editor, drag-to-reorder bullets, and live template switching.',
          stack: ['Flutter', 'Dart', 'MVVM'],
        },
        {
          name: 'PDF Rendering Engine',
          responsibility: 'Vector typography, smart page-break calculation, and ATS-selectable text output.',
          stack: ['Dart PDF Engine', 'Custom Layout Builders'],
        },
        {
          name: 'Persistence & Sync',
          responsibility: 'Offline draft storage with optional Firebase cloud backup across devices.',
          stack: ['Local Draft Storage', 'Firebase Auth', 'Firestore'],
        },
      ],
      frontend:
        'Flutter reactive step-by-step editor with debounced live preview pane and accessible form validation.',
      backend:
        'Optional Firebase Auth + Firestore cloud draft backup for cross-device resume synchronization.',
      authFlow:
        'Local-first anonymous usage with optional Firebase sign-in to sync saved resume drafts to the user UID.',
      stateManagement:
        'Immutable CVDocument model managed by MVVM ViewModel with undo-friendly section updates.',
      errorHandling:
        'Validates empty/malformed date ranges and URL fields before PDF export and handles storage quota errors gracefully.',
      deployment:
        'Compiled cross-platform mobile bundle with on-device PDF rendering requiring zero server round-trips.',
    },
    features: [
      'Real-time preview synced cleanly to form edits',
      'Multiple ATS-parseable templates with typography and accent controls',
      'Section reordering across Experience, Projects, Skills, and Education',
      'Vector PDF export with selectable text and clickable portfolio/GitHub links',
      'Offline-first draft saving with duplicate and version cloning',
    ],
    technologies: ['Flutter', 'Dart', 'MVVM', 'Firebase', 'PDF Generation', 'Clean Architecture'],
    securityConsiderations: [
      'PDF generation runs entirely on-device so private applicant contact details never traverse third-party servers.',
      'Cloud sync documents are strictly isolated by authenticated Firebase user UID.',
    ],
    performanceConsiderations: [
      'Debounced PDF preview rebuilds maintain smooth typing responsiveness on mid-range mobile devices.',
      'Font subsets and vector primitives keep exported PDF file sizes compact.',
    ],
    challenges: [
      {
        title: 'Multi-Page Overflow & Orphan Headings in PDF Export',
        problem: 'Long experience sections caused headings to appear orphaned at the bottom of page 1.',
        resolution:
          'Built wrap-aware PDF block builders that bind section titles to at least their first item before breaking pages.',
      },
    ],
    engineeringDecisions: [
      {
        decision: 'Rendered vector PDFs directly via Dart PDF primitives instead of HTML-to-image screenshots',
        rationale: 'Guarantees ATS text parseability, crisp zoom at any DPI, and clickable hyperlinks.',
      },
    ],
    implementationDetails: [
      'Serialized resume models to versioned JSON schemas for backward-compatible template upgrades.',
      'Debounced preview rebuilds to maintain smooth typing UX.',
    ],
    outcomes: [
      'Enabled offline, zero-latency vector CV generation across multiple ATS-friendly layouts.',
      'Separated CV domain schema cleanly from PDF layout renderers for rapid template additions.',
    ],
    metrics: [
      { label: 'Export Format', value: 'Vector ATS PDF' },
      { label: 'Offline Mode', value: '100% On-Device' },
      { label: 'Pattern', value: 'MVVM + Strategy' },
    ],
    screenshots: [
      {
        src: '/images/projects/resume-maker.svg',
        alt: 'Resume Maker template editor and PDF preview interface',
        caption: 'Structured CV Editor & Live Vector Preview',
        aspect: 'mobile',
      },
    ],
    githubUrl: 'https://github.com/MEhsan1237',
    accentFrom: '#9333EA',
    accentTo: '#EC4899',
  },
  {
    slug: 'room-booking',
    title: 'Room Booking Application',
    tagline: 'Conflict-free room reservation engine with calendar availability and admin workflows.',
    category: 'fullstack',
    featured: true,
    year: '2024',
    status: 'Production',
    role: 'Full-Stack Developer — Designed REST APIs, MongoDB indexing & overlap prevention queries, React booking flow, and role-based host dashboard.',
    summary:
      'A full-stack room & venue booking system providing instant date-range availability search, transparent pricing breakdowns, reservation lifecycle management, and host administration.',
    problem:
      'Manual spreadsheet and phone-based room scheduling frequently caused double bookings, unclear cancellation states, and slow confirmation workflows.',
    solution:
      'Implemented atomic availability checks on the backend paired with a responsive React booking flow, Zod validation, and structured reservation state transitions.',
    architecture: {
      pattern: 'Layered REST Architecture (Controller → Service → Repository)',
      summary:
        'Clean backend separation ensuring business rules (overlap checks, pricing, cancellation windows) live inside testable services rather than route handlers.',
      layers: [
        {
          name: 'Web Client',
          responsibility: 'Search filters, date-range selector, dynamic price breakdown, and responsive reservation cards.',
          stack: ['React', 'TypeScript', 'Tailwind CSS', 'React Hook Form'],
        },
        {
          name: 'API & Validation Layer',
          responsibility: 'JWT auth middleware, Zod payload validation, and conflict-free booking transactions.',
          stack: ['Node.js', 'Express.js', 'Zod'],
        },
        {
          name: 'Database Layer',
          responsibility: 'Indexed room availability queries and audit-friendly booking state records.',
          stack: ['MongoDB', 'Mongoose'],
        },
      ],
      frontend:
        'Responsive React + TypeScript interface with accessible date controls, capacity filters, and mobile-first reservation summaries.',
      backend:
        'Express.js REST API organized into routes, validation middleware, domain services, and Mongoose repositories.',
      authFlow:
        'HTTP-only cookie / JWT authentication separating Guest booking actions from Host inventory management.',
      stateManagement:
        'URL-synchronized search filters combined with React Hook Form + Zod for booking confirmation state.',
      errorHandling:
        'Centralized Express error middleware mapping Mongoose conflicts and validation errors to uniform JSON responses.',
      deployment:
        'React frontend paired with Node.js/Express API and MongoDB Atlas cluster.',
    },
    features: [
      'Date-range overlap detection preventing concurrent double-bookings',
      'Dynamic filtering by capacity, amenities, price tier, and availability',
      'Role-based Host & Guest portals with booking history and status transitions',
      'Server-verified price breakdown (nights, taxes, service fees)',
      'Mobile-first responsive layout with accessible keyboard calendar controls',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'REST APIs'],
    databaseDesign: {
      engine: 'MongoDB (Compound Indexed Collections)',
      overview:
        'Uses compound indexes on `{ roomId, status, checkIn, checkOut }` for fast conflict queries without scanning entire collections.',
      tables: [
        {
          name: 'rooms',
          purpose: 'Stores room specs, base nightly rate, amenities, and active status.',
          columns: [
            { name: '_id', type: 'ObjectId (PK)', notes: 'Unique room ID' },
            { name: 'capacity', type: 'number', notes: 'Max guests supported' },
            { name: 'pricePerNight', type: 'number', notes: 'Stored in minor currency units' },
          ],
        },
        {
          name: 'bookings',
          purpose: 'Records guest reservations, date spans, and verified total amount.',
          columns: [
            { name: 'roomId', type: 'ObjectId (FK)', notes: 'Indexed reference to rooms' },
            { name: 'checkIn / checkOut', type: 'Date', notes: 'Normalized UTC midnight bounds' },
            { name: 'status', type: 'enum', notes: 'pending | confirmed | cancelled' },
          ],
        },
      ],
    },
    apiArchitecture: {
      overview: 'RESTful endpoints enforce Zod validation and server-side overlap checks before committing bookings.',
      endpoints: [
        { method: 'GET', path: '/api/rooms/available', purpose: 'Filters rooms with zero overlapping active bookings' },
        { method: 'POST', path: '/api/bookings', purpose: 'Atomically verifies availability, computes total, and creates reservation' },
        { method: 'PATCH', path: '/api/bookings/:id/status', purpose: 'Handles authorized confirmation or cancellation transitions' },
      ],
    },
    securityConsiderations: [
      'Server recalculates nightly totals directly from database room rates, ignoring client-submitted prices.',
      'Role middleware verifies host ownership before allowing room edits or reservation status overrides.',
    ],
    performanceConsiderations: [
      'Compound MongoDB indexes keep availability overlap queries fast as booking history grows.',
      'Normalized UTC midnight date boundaries prevent timezone drift bugs.',
    ],
    challenges: [
      {
        title: 'Race Conditions During Simultaneous Checkout',
        problem: 'Two users confirming the same dates milliseconds apart could create overlapping bookings.',
        resolution:
          'Wrapped availability verification and booking insertion inside an atomic MongoDB transaction with normalized UTC date boundaries.',
      },
    ],
    engineeringDecisions: [
      {
        decision: 'Stored prices in integer minor units and computed totals strictly server-side',
        rationale: 'Eliminates floating-point rounding bugs and prevents client price tampering.',
      },
    ],
    implementationDetails: [
      'Server recomputes nights × rate prior to persisting every reservation.',
      'Responsive booking tables collapse cleanly into mobile cards with zero horizontal overflow.',
    ],
    outcomes: [
      'Eliminated overlapping reservation conflicts via transactional availability checks.',
      'Delivered clean separation between REST routing, validation, and MongoDB persistence.',
    ],
    metrics: [
      { label: 'Double Bookings', value: '0 (Atomic)' },
      { label: 'Query Strategy', value: 'Compound Index' },
      { label: 'Validation', value: 'Server + Client Zod' },
    ],
    screenshots: [
      {
        src: '/images/projects/room-booking.svg',
        alt: 'Room Booking availability search and reservation interface',
        caption: 'Availability Calendar & Instant Price Breakdown',
        aspect: 'desktop',
      },
    ],
    githubUrl: 'https://github.com/MEhsan1237',
    accentFrom: '#6D28D9',
    accentTo: '#14B8A6',
  },
  {
    slug: 'ecommerce-platform',
    title: 'E-commerce Application',
    tagline: 'High-conversion storefront with cart persistence, search filtering, and order management.',
    category: 'fullstack',
    featured: true,
    year: '2024',
    status: 'Production',
    role: 'Full-Stack Web Engineer — Built SSR product catalog, persistent cart state, Node/Express REST APIs, and admin inventory controls.',
    summary:
      'A scalable modern e-commerce web application engineered for fast product discovery, persistent multi-device carts, validated checkout workflows, and clean order fulfillment tracking.',
    problem:
      'Client-heavy storefronts suffer from weak SEO indexing on catalog pages, sluggish mobile filtering, and inconsistent cart state across sessions.',
    solution:
      'Combined server-rendered product routes for SEO with optimistic cart interactions, indexed catalog filtering, and a clean Express/MongoDB order pipeline.',
    architecture: {
      pattern: 'Hybrid SSR Storefront + REST API',
      summary:
        'Public catalog pages prioritize SEO and fast LCP, while cart, checkout, and admin inventory panels run through validated REST endpoints.',
      layers: [
        {
          name: 'Storefront UI',
          responsibility: 'Responsive product grids, facet filters, image galleries, and slide-over cart drawer.',
          stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
        },
        {
          name: 'Commerce API',
          responsibility: 'Auth, inventory stock verification, coupon validation, and order state machine.',
          stack: ['Node.js', 'Express.js', 'Zod'],
        },
        {
          name: 'Data Persistence',
          responsibility: 'Product variants, user carts, and immutable order snapshots.',
          stack: ['MongoDB', 'Supabase / PostgreSQL'],
        },
      ],
      frontend:
        'Server-rendered product pages paired with client cart drawer and accessible facet filters.',
      backend:
        'Node.js + Express REST services managing SKU stock verification, order snapshots, and fulfillment state.',
      authFlow:
        'Guest cart persistence seamlessly merges with authenticated customer accounts upon sign-in.',
      stateManagement:
        'Optimistic client cart state synchronized with server inventory checks at checkout.',
      errorHandling:
        'Out-of-stock or price-change discrepancies return actionable line-item feedback before payment/order confirmation.',
      deployment:
        'Next.js storefront deployed on Vercel connected to Node.js/MongoDB commerce services.',
    },
    features: [
      'Multi-facet catalog filtering (category, price range, availability)',
      'Accessible slide-over cart drawer with optimistic quantity controls',
      'Immutable order line-item snapshots preserving historical pricing',
      'Admin dashboard for SKU stock updates and order fulfillment status',
      'Responsive 1–4 column fluid product grid with zero layout shift',
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    apiArchitecture: {
      overview: 'Commerce endpoints validate stock counts and snapshot unit prices before creating orders.',
      endpoints: [
        { method: 'GET', path: '/api/products', purpose: 'Paginated catalog query with category and search filters' },
        { method: 'POST', path: '/api/orders/checkout', purpose: 'Verifies live inventory and creates immutable order snapshot' },
        { method: 'PATCH', path: '/api/admin/products/:id', purpose: 'Protected SKU stock and pricing update' },
      ],
    },
    securityConsiderations: [
      'Checkout reconciles all item prices from authoritative product records on the server.',
      'Admin catalog mutations require verified role authorization.',
    ],
    performanceConsiderations: [
      'Server-rendered catalog pages deliver fast First Contentful Paint and crawlable product metadata.',
      'Explicit image aspect ratios eliminate Cumulative Layout Shift (CLS) on product grids.',
    ],
    challenges: [
      {
        title: 'Stale Prices & Stock Mismatch at Checkout',
        problem: 'Items left in a cart over days could reflect outdated prices or depleted inventory.',
        resolution:
          'Added server-side checkout reconciliation verifying live stock counts and snapshotting current prices atomically before order creation.',
      },
    ],
    engineeringDecisions: [
      {
        decision: 'Stored immutable product snapshots inside order line items',
        rationale: 'Ensures historical invoices remain accurate even if product titles or prices change later.',
      },
    ],
    implementationDetails: [
      'Configured responsive image sizing and skeleton states so product grids maintain zero CLS.',
      'Shared strict TypeScript interfaces across product cards, cart state, and API responses.',
    ],
    outcomes: [
      'Built an SEO-indexed storefront paired with validated checkout and admin fulfillment controls.',
      'Maintained smooth mobile shopping ergonomics across narrow and wide viewports.',
    ],
    metrics: [
      { label: 'Layout Shift', value: '0.00 CLS' },
      { label: 'Viewport Support', value: '320px–4K' },
      { label: 'Order Integrity', value: 'Snapshot Verified' },
    ],
    screenshots: [
      {
        src: '/images/projects/ecommerce-platform.svg',
        alt: 'Full-Stack E-Commerce storefront and cart drawer',
        caption: 'Responsive Storefront Grid & Slide-Over Cart',
        aspect: 'desktop',
      },
    ],
    githubUrl: 'https://github.com/MEhsan1237',
    accentFrom: '#7C3AED',
    accentTo: '#F59E0B',
  },
  {
    slug: 'saas-dashboard',
    title: 'SaaS Management Dashboard',
    tagline: 'Multi-tenant B2B workspace with live KPIs, Supabase RLS, and responsive data tables.',
    category: 'saas',
    featured: true,
    year: '2025',
    status: 'Case Study',
    role: 'Principal Frontend & Backend Architect — Designed multi-tenant Supabase schema with Row-Level Security, Next.js App Router dashboard, and accessible data layouts.',
    summary:
      'A production-grade B2B SaaS control plane featuring organization workspaces, role-based access control (RBAC), responsive KPI cards, audit logs, and team management.',
    problem:
      'B2B dashboards frequently break on tablet/mobile screens due to wide tables, leak tenant data when authorization relies solely on UI checks, and feel sluggish under heavy client state.',
    solution:
      'Built an App Router architecture backed by PostgreSQL Row-Level Security (RLS) in Supabase, modular overflow-contained tables, and URL-synced filters.',
    architecture: {
      pattern: 'Multi-Tenant App Router + Postgres RLS',
      summary:
        'Database-enforced tenant isolation paired with Server Component data fetching and URL-driven table/filter state.',
      layers: [
        {
          name: 'Workspace Shell',
          responsibility: 'Collapsible sidebar, mobile drawer, organization switcher, and theme system.',
          stack: ['Next.js App Router', 'TypeScript', 'Tailwind CSS'],
        },
        {
          name: 'Data & Analytics UI',
          responsibility: 'KPI summary cards, URL-synced filters, and overflow-safe responsive tables.',
          stack: ['React', 'Zod', 'Lucide Icons'],
        },
        {
          name: 'Multi-Tenant Backend',
          responsibility: 'Auth sessions, RBAC policies, and audit log triggers at the database layer.',
          stack: ['Supabase', 'PostgreSQL RLS', 'REST / Edge Functions'],
        },
      ],
      frontend:
        'Next.js App Router Server Components streaming workspace KPIs with lightweight client islands for filtering and modals.',
      backend:
        'Supabase PostgreSQL with Row-Level Security policies and validated mutation handlers.',
      authFlow:
        'Supabase session cookies verified server-side, resolving active organization membership and RBAC role.',
      stateManagement:
        'URL searchParams for table pagination, sorting, and filter state (shareable and reload-safe).',
      errorHandling:
        'Route-level error boundaries (`error.tsx`) paired with structured Zod validation feedback on team invite/role mutations.',
      deployment:
        'Deployed on Vercel with managed Supabase PostgreSQL & Auth.',
    },
    features: [
      'Organization-level multi-tenancy enforced via PostgreSQL Row-Level Security',
      'Role-Based Access Control (Owner, Admin, Member) across routes and actions',
      'URL-persisted search, sorting, and pagination state',
      'Overflow-contained responsive tables + mobile summary views',
      'Dark/Light theme tokens tuned for long-session readability',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Zod', 'Clean Architecture'],
    databaseDesign: {
      engine: 'PostgreSQL (Supabase with RLS)',
      overview:
        'Every tenant-scoped table carries `org_id` and enforces membership policies directly in SQL so no API route can accidentally leak cross-tenant rows.',
      tables: [
        {
          name: 'organizations',
          purpose: 'Tenant workspace metadata, plan tier, and billing status.',
          columns: [
            { name: 'id', type: 'uuid (PK)', notes: 'Generated workspace UUID' },
            { name: 'slug', type: 'text (unique)', notes: 'Workspace URL identifier' },
            { name: 'plan', type: 'enum', notes: 'free | pro | enterprise' },
          ],
        },
        {
          name: 'memberships',
          purpose: 'Maps users to organizations with explicit RBAC roles.',
          columns: [
            { name: 'org_id', type: 'uuid (FK)', notes: 'References organizations.id' },
            { name: 'user_id', type: 'uuid (FK)', notes: 'References auth.users.id' },
            { name: 'role', type: 'enum', notes: 'owner | admin | member' },
          ],
        },
      ],
    },
    apiArchitecture: {
      overview: 'Server-validated workspace mutations enforce RBAC role checks alongside Postgres RLS.',
      endpoints: [
        { method: 'GET', path: '/api/workspaces/:orgId/metrics', purpose: 'Aggregates tenant-scoped KPI metrics' },
        { method: 'POST', path: '/api/workspaces/:orgId/members', purpose: 'Validates invite payload and assigns RBAC role' },
        { method: 'PATCH', path: '/api/workspaces/:orgId/settings', purpose: 'Owner/Admin-only workspace configuration update' },
      ],
    },
    securityConsiderations: [
      'Tenant isolation enforced directly at the PostgreSQL layer via RLS policies rather than relying solely on frontend conditionals.',
      'All team role mutations validate caller permissions and Zod input schemas server-side.',
    ],
    performanceConsiderations: [
      'Server Components fetch initial dashboard tables directly, minimizing client JavaScript hydration.',
      'URL-driven filters prevent redundant client-side global store rerenders.',
    ],
    challenges: [
      {
        title: 'Preventing Wide Data Tables from Breaking Mobile Layouts',
        problem: 'Dense analytics tables pushed mobile viewports horizontally, causing whole-page scrollbars.',
        resolution:
          'Isolated tables inside `min-w-0` flex parents with dedicated horizontal scroll containers and responsive card summaries.',
      },
    ],
    engineeringDecisions: [
      {
        decision: 'Persisted filter/sort/pagination state in URL query parameters',
        rationale: 'Makes filtered dashboard views bookmarkable, shareable, and resilient across browser reloads.',
      },
    ],
    implementationDetails: [
      'Separated server data queries from client filter controls for fast initial SSR.',
      'Validated all mutation inputs with shared Zod schemas prior to Supabase writes.',
    ],
    outcomes: [
      'Established database-backed multi-tenant security and zero-overflow responsive dashboard layouts.',
      'Demonstrated scalable App Router separation between Server Components and interactive client islands.',
    ],
    metrics: [
      { label: 'Tenant Isolation', value: 'Postgres RLS' },
      { label: 'Mobile Overflow', value: '0px' },
      { label: 'State Sync', value: 'URL SearchParams' },
    ],
    screenshots: [
      {
        src: '/images/projects/saas-dashboard.svg',
        alt: 'Multi-Tenant SaaS Analytics Dashboard overview',
        caption: 'KPI Overview, RBAC Workspace & Responsive Table',
        aspect: 'desktop',
      },
    ],
    githubUrl: 'https://github.com/MEhsan1237',
    accentFrom: '#8B5CF6',
    accentTo: '#06B6D4',
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projectsData.find((project) => project.slug === slug)
}

export function getRelatedProjects(currentSlug: string, limit = 3): Project[] {
  const current = getProjectBySlug(currentSlug)
  const others = projectsData.filter((p) => p.slug !== currentSlug)
  if (!current) return others.slice(0, limit)
  const sameCategory = others.filter((p) => p.category === current.category)
  const differentCategory = others.filter((p) => p.category !== current.category)
  return [...sameCategory, ...differentCategory].slice(0, limit)
}

export function getAdjacentProjects(currentSlug: string): {
  previous: Project | null
  next: Project | null
} {
  const index = projectsData.findIndex((p) => p.slug === currentSlug)
  if (index === -1) return { previous: null, next: null }
  return {
    previous: index > 0 ? projectsData[index - 1] : null,
    next: index < projectsData.length - 1 ? projectsData[index + 1] : null,
  }
}
