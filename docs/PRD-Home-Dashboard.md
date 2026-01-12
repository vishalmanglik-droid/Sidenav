# Product Requirements Document: Home Dashboard

**Version:** 1.0  
**Last Updated:** January 2026  
**Product:** Helo Platform - Home Dashboard

---

## 1. Executive Summary

The Home Dashboard serves as the central command center for the Helo platform, providing users with a personalized, role-based view of their communication ecosystem. It consolidates insights from two core products—**Helo-Broadcast** (campaign messaging) and **Helo-Clarity** (customer intelligence)—into actionable widgets.

---

## 2. User Personas & Access Levels

| Persona | Description | Widget Access |
|---------|-------------|---------------|
| **Owner** | Full platform access, billing, team management | All widgets, full data |
| **Admin** | Operational access, campaign management | All widgets, filtered by permissions |
| **Child User** | Limited access, task-focused | Subset of widgets, role-specific data |

---

## 3. Widget Architecture

### 3.1 Layout Structure

```
┌─────────────────────────────────────────────────────────────────┐
│                        HEADER                                    │
├─────────────────────────────────────────┬───────────────────────┤
│                                         │                       │
│         MAIN GRID (3 columns)           │   FIXED RIGHT PANEL   │
│                                         │   (Action Required)   │
│  ┌─────────┬─────────┬─────────┐       │                       │
│  │ Widget  │ Widget  │ Widget  │       │   64px width          │
│  ├─────────┴─────────┼─────────┤       │                       │
│  │   Large Widget    │ Widget  │       │                       │
│  ├─────────┬─────────┴─────────┤       │                       │
│  │ Widget  │   Medium Widget   │       │                       │
│  └─────────┴───────────────────┘       │                       │
│                                         │                       │
└─────────────────────────────────────────┴───────────────────────┘
```

### 3.2 Widget Sizing

| Size | Column Span | Use Case |
|------|-------------|----------|
| **Small** | 1 column | Single metric, status indicators |
| **Medium** | 2 columns | Charts, lists, multi-metric displays |
| **Large** | 3 columns (full width) | Comprehensive overviews, data tables |

### 3.3 Widget Categories

1. **Insights** - Data analytics and performance metrics
2. **Operations** - Day-to-day workflow and actions
3. **Commerce** - Billing, credits, consumption
4. **Resources** - Help, documentation, team management

---

## 4. Product Widgets Specification

### 4.1 Helo-Broadcast Summary Widget

**Purpose:** Provide a quick overview of campaign performance and messaging health.

#### Data Points

| Metric | Description | Source |
|--------|-------------|--------|
| Active Campaigns | Currently running campaigns | Campaign DB |
| Scheduled Campaigns | Queued for future send | Campaign DB |
| Pending Approvals | Awaiting user/admin approval | Workflow DB |
| Total Messages Sent | Aggregate across all channels | Messaging API |
| Delivery Rate | % successfully delivered | Messaging API |
| Channel Performance | Per-channel delivery rates | Messaging API |

#### Proposed Charts

| Chart Type | Data Visualization | Interaction |
|------------|-------------------|-------------|
| **Stacked Bar Chart** | Messages sent by channel (SMS, WhatsApp, RCS) over last 7 days | Hover for daily breakdown |
| **Donut Chart** | Campaign status distribution (Active/Scheduled/Completed/Failed) | Click to filter list |
| **Sparkline** | Delivery rate trend (last 30 days) | Tooltip with exact values |
| **Horizontal Progress Bars** | Channel-wise delivery rates | Color-coded by threshold |

#### Actions

| Action | Navigation | CTA Text |
|--------|------------|----------|
| View All Campaigns | `/broadcast/campaigns` | "View All" |
| Create New Campaign | `/broadcast/campaigns/new` | "New Campaign" |
| View Campaign Details | `/broadcast/campaigns/:id` | Click on campaign row |
| Manage Pending Approvals | `/broadcast/campaigns?status=pending` | Badge click |

#### Recent Campaigns List

Display last 3-5 campaigns with:
- Campaign name
- Channel badge (SMS/WhatsApp/RCS)
- Status indicator (Active ✓, Scheduled ⏰, Failed ⚠)
- Sent count or scheduled time

---

### 4.2 Helo-Clarity Summary Widget

**Purpose:** Surface customer intelligence and behavioral insights.

#### Data Points

| Metric | Description | Source |
|--------|-------------|--------|
| Total Customers | Unique customer profiles | Customer DB |
| Active Customers | Engaged in last 30 days | Events DB |
| New Customers | Added this period | Customer DB |
| Customer Segments | Total defined segments | Segments DB |
| Recent Events | Latest customer activities | Events Stream |
| Engagement Score | Average customer engagement | Analytics Engine |

#### Proposed Charts

| Chart Type | Data Visualization | Interaction |
|------------|-------------------|-------------|
| **Area Chart** | Customer growth over time (new vs. churned) | Time range selector |
| **Pie Chart** | Customer distribution by segment | Click to drill down |
| **Line Chart** | Engagement score trend | Hover for daily values |
| **Bar Chart** | Top 5 event types by frequency | Click to view event stream |

#### Actions

| Action | Navigation | CTA Text |
|--------|------------|----------|
| View All Customers | `/clarity/customers` | "View Customers" |
| Create Segment | `/clarity/customers/segments/new` | "Create Segment" |
| View Event Library | `/clarity/events/library` | "Event Library" |
| View Live Stream | `/clarity/events/live-stream` | "Live Stream" |

#### Recent Events List

Display last 5 events with:
- Event type icon
- Customer identifier (anonymized if needed)
- Timestamp (relative)
- Event category

---

### 4.3 Quick Actions Widget

**Purpose:** Provide one-click access to frequent tasks across products.

#### Actions Matrix

| Action | Icon | Navigation | Product |
|--------|------|------------|---------|
| New Campaign | `Send` | `/broadcast/campaigns/new` | Broadcast |
| Create Segment | `Users` | `/clarity/customers/segments/new` | Clarity |
| View Reports | `BarChart3` | `/analyze/reports` | Analyze |
| Upload Contacts | `Upload` | `/clarity/customers/import` | Clarity |
| Schedule Message | `Calendar` | `/broadcast/campaigns/new?type=scheduled` | Broadcast |
| Create Template | `FileText` | `/broadcast/templates/new` | Broadcast |

---

## 5. Core Dashboard Widgets

### 5.1 Consumption & Spend Widget

**Size:** Large (3 columns)

#### Data Points

| Metric | Description | Update Frequency |
|--------|-------------|------------------|
| Total Spend | Current billing period spend | Real-time |
| Spend Trend | % change from last period | Daily |
| Channel Breakdown | Spend per channel | Real-time |
| Usage Limits | % of quota consumed | Real-time |
| Active Users | Platform users in period | Daily |

#### Proposed Charts

| Chart Type | Purpose |
|------------|---------|
| **Grouped Bar Chart** | Channel spend comparison (current vs. previous period) |
| **Gauge Charts** | Usage % per channel with threshold indicators |
| **Line Chart** | Daily spend trend with forecast |

---

### 5.2 Ecosystem Health Widget

**Size:** Medium (2 columns)

#### Data Points

| Metric | Status Levels |
|--------|--------------|
| API Latency | Good (<100ms), Warning (100-500ms), Critical (>500ms) |
| Uptime | % availability last 30 days |
| Error Rate | % of failed requests |
| Queue Depth | Messages pending delivery |

#### Visualization

- **Status Pills:** Color-coded health indicators per service
- **Sparklines:** Latency trends per channel
- **Alert Badges:** Count of active incidents

---

### 5.3 Performance Snapshot Widget

**Size:** Medium (2 columns)

#### Data Points

| Metric | Benchmark |
|--------|-----------|
| Delivery Rate | Target: 98%+ |
| Open Rate | Industry avg: 20-25% |
| Click Rate | Industry avg: 2-5% |
| Conversion Rate | Custom target |

#### Proposed Charts

| Chart Type | Purpose |
|------------|---------|
| **Radial Progress** | Each metric with target comparison |
| **Comparison Bar** | This period vs. last period |

---

### 5.4 Action Required Widget

**Size:** Fixed Right Panel

#### Priority Levels

| Priority | Color | Auto-dismiss |
|----------|-------|--------------|
| Critical | Red | No |
| High | Orange | No |
| Medium | Yellow | After 7 days |
| Low | Blue | After 14 days |

#### Action Types

- Template approval needed
- Campaign budget exceeded
- Compliance review pending
- Account verification required
- Payment method expiring

---

### 5.5 Scheduled & Upcoming Widget

**Size:** Small (1 column)

#### Data Points

- Campaigns scheduled for next 7 days
- Recurring campaign next runs
- Scheduled reports
- Maintenance windows

---

### 5.6 Recent Activity Widget

**Size:** Medium (2 columns)

#### Activity Types

| Type | Icon | Description |
|------|------|-------------|
| Campaign | `Send` | Campaign started/completed |
| User | `User` | Login, settings change |
| System | `Settings` | Config updates |
| Alert | `AlertTriangle` | Warnings, errors |

---

### 5.7 Compliance & DND Widget

**Size:** Small (1 column)

#### Data Points

- DND registry last updated
- Compliance score
- Pending consent requests
- Opt-out rate trend

---

### 5.8 Billing & Credits Widget

**Size:** Small (1 column)

#### Data Points

- Current balance
- Credits remaining
- Next billing date
- Payment status

---

### 5.9 Recommended for You Widget

**Size:** Medium (2 columns)

#### Recommendation Types

- Feature suggestions based on usage
- Optimization tips
- Training resources
- New feature announcements

---

### 5.10 Team Access Widget

**Size:** Small (1 column)

#### Data Points

- Active team members
- Pending invitations
- Recent permission changes

---

### 5.11 Announcements Widget

**Size:** Small (1 column)

#### Content Types

- Product updates
- Maintenance notices
- New feature releases
- Policy changes

---

## 6. Areas of Work (12 Domains)

| # | Area | Primary Widget | Secondary Widgets |
|---|------|---------------|-------------------|
| 1 | Campaign Management | Broadcast Summary | Scheduled, Performance |
| 2 | Customer Intelligence | Clarity Summary | Recent Activity |
| 3 | Analytics & Reporting | Performance Snapshot | Consumption |
| 4 | Compliance & Governance | Compliance/DND | Action Required |
| 5 | Billing & Finance | Billing/Credits | Consumption |
| 6 | Team Collaboration | Team Access | Recent Activity |
| 7 | Platform Health | Ecosystem Health | Announcements |
| 8 | Automation & Flows | Scheduled/Upcoming | Broadcast Summary |
| 9 | Template Management | Quick Actions | Broadcast Summary |
| 10 | Audience Segmentation | Clarity Summary | Quick Actions |
| 11 | Optimization | Recommended | Performance Snapshot |
| 12 | Administration | Action Required | Team Access |

---

## 7. Interaction Patterns

### 7.1 Widget Customization

- **Toggle Visibility:** Enable/disable widgets via Customize dialog
- **Reorder:** Move widgets up/down within category
- **Persistence:** Settings saved to localStorage
- **Reset:** Option to restore default configuration

### 7.2 Data Refresh

| Widget Type | Refresh Strategy |
|-------------|------------------|
| Real-time metrics | WebSocket/polling (30s) |
| Aggregated data | On page load + manual refresh |
| Static content | Cache for 1 hour |

### 7.3 Empty States

Each widget should handle:
- No data available
- Loading state (skeleton)
- Error state with retry option
- First-time user guidance

---

## 8. Navigation Map

```
Home Dashboard
├── Broadcast Summary Widget
│   ├── → /broadcast/campaigns (View All)
│   ├── → /broadcast/campaigns/new (New Campaign)
│   └── → /broadcast/campaigns/:id (Campaign Details)
│
├── Clarity Summary Widget
│   ├── → /clarity/customers (View Customers)
│   ├── → /clarity/customers/segments/new (Create Segment)
│   ├── → /clarity/events/library (Event Library)
│   └── → /clarity/events/live-stream (Live Stream)
│
├── Quick Actions Widget
│   ├── → /broadcast/campaigns/new
│   ├── → /clarity/customers/segments/new
│   ├── → /analyze/reports
│   ├── → /clarity/customers/import
│   └── → /broadcast/templates/new
│
├── Consumption & Spend Widget
│   └── → /settings/billing (Billing Details)
│
├── Action Required Widget
│   └── → Context-specific deep links
│
└── All Widgets
    └── → Widget-specific detail pages
```

---

## 9. Chart Library Recommendations

Using **Recharts** (already installed):

| Chart Component | Use Cases |
|-----------------|-----------|
| `AreaChart` | Trends over time (customers, spend) |
| `BarChart` | Comparisons (channels, periods) |
| `LineChart` | Performance metrics over time |
| `PieChart` | Distribution (segments, status) |
| `RadialBarChart` | Progress/completion metrics |
| `ComposedChart` | Multi-metric dashboards |

---

## 10. Success Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Time to First Action | < 5 seconds | Analytics |
| Widget Engagement Rate | > 60% interact with widgets | Click tracking |
| Dashboard Load Time | < 2 seconds | Performance monitoring |
| Customization Adoption | > 40% customize layout | Feature usage |

---

## 11. Future Enhancements

1. **Drag-and-drop** widget reordering
2. **AI-powered** widget recommendations based on role
3. **Dark mode** optimized charts
4. **Mobile-responsive** widget layouts
5. **Export** dashboard snapshots
6. **Scheduled** dashboard email reports

---

## 12. Technical Dependencies

- React 18.x
- Recharts 2.x (charting)
- Tailwind CSS (styling)
- Lucide React (icons)
- localStorage (persistence)
- React Router (navigation)

---

*Document maintained by Product Team*
