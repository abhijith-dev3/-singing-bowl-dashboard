import React from "react";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  CircleCheck,
  Clock3,
  Download,
  Globe2,
  Mail,
  MoreHorizontal,
  Plus,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  ChevronDown,
  Settings,
} from "lucide-react";
import { campaignRows } from "../data";

export function pageDescription(page) {
  return (
    {
      "Buyer discovery":
        "Find and collect potential international buyers from online sources.",
      "Lead management":
        "Review buyer records, contact details and email quality.",
      "Email validation": "Review email address quality before outreach.",
      "AI classification":
        "Organize prospects into business and individual buyer groups.",
      "Email campaigns": "Prepare and monitor personalized buyer outreach.",
      Reports: "Review lead acquisition and campaign performance.",
      Settings: "Manage workspace preferences and workflow settings.",
    }[page] || "Manage your buyer discovery workflow."
  );
}
export function Overview({ buyers, onView, onAdd }) {
  const verified = buyers.filter((b) => b.status === "Verified").length;
  return (
    <>
      <div className="notice">
        <div className="notice-symbol">
          <Activity size={17} />
        </div>
        <div>
          <b>Buyer workflow at a glance</b>
          <span>Discover → Extract → Validate → Classify → Send → Track</span>
        </div>
        <span className="notice-tag">WORKFLOW ACTIVE</span>
      </div>
      <section className="metric-grid">
        <Metric
          title="Total buyers"
          value={String(buyers.length).padStart(2, "0")}
          change="Across all sources"
          icon={Users}
          tone="blue"
        />
        <Metric
          title="Verified emails"
          value={String(verified).padStart(2, "0")}
          change={`${buyers.length ? Math.round((verified / buyers.length) * 100) : 0}% of buyer records`}
          icon={ShieldCheck}
          tone="green"
        />
        <Metric
          title="Business buyers"
          value={String(
            buyers.filter((b) => b.type === "Business").length,
          ).padStart(2, "0")}
          change="AI classification group"
          icon={Globe2}
          tone="violet"
        />
        <Metric
          title="Emails sent"
          value="60"
          change="Sample campaign activity"
          icon={Send}
          tone="amber"
        />
      </section>
      <div className="dashboard-grid">
        <section className="panel performance-panel">
          <div className="panel-head">
            <div>
              <h2>Outreach performance</h2>
              <p>Illustrative campaign activity over the last 7 days</p>
            </div>
            <button className="select-like">
              Last 7 days <ChevronDown size={14} />
            </button>
          </div>
          <div className="chart-legend">
            <span>
              <i className="legend-dot teal" /> Emails sent
            </span>
            <span>
              <i className="legend-dot blue-dot" /> Emails opened
            </span>
          </div>
          <div className="chart-wrap">
            <div className="y-labels">
              <span>60</span>
              <span>45</span>
              <span>30</span>
              <span>15</span>
              <span>0</span>
            </div>
            <svg
              className="line-chart"
              viewBox="0 0 640 220"
              preserveAspectRatio="none"
              role="img"
              aria-label="Illustrative line chart of emails sent and opened"
            >
              <defs>
                <linearGradient id="fillTeal" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#2aa99d" stopOpacity=".18" />
                  <stop offset="100%" stopColor="#2aa99d" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[15, 60, 105, 150, 195].map((y) => (
                <line
                  key={y}
                  x1="0"
                  x2="640"
                  y1={y}
                  y2={y}
                  stroke="#e9eef3"
                  strokeDasharray="4 5"
                />
              ))}
              <path
                d="M0 164 L105 135 L210 145 L315 86 L420 104 L525 52 L640 70 L640 195 L0 195Z"
                fill="url(#fillTeal)"
              />
              <polyline
                points="0,164 105,135 210,145 315,86 420,104 525,52 640,70"
                fill="none"
                stroke="#239f94"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polyline
                points="0,182 105,162 210,168 315,126 420,139 525,103 640,115"
                fill="none"
                stroke="#477fc2"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {[
                [0, 164],
                [105, 135],
                [210, 145],
                [315, 86],
                [420, 104],
                [525, 52],
                [640, 70],
              ].map(([x, y], i) => (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="4"
                  fill="#fff"
                  stroke="#239f94"
                  strokeWidth="2.5"
                />
              ))}
            </svg>
          </div>
          <div className="x-labels">
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
          </div>
        </section>
        <section className="panel sources-panel">
          <div className="panel-head">
            <div>
              <h2>Lead sources</h2>
              <p>Where prospects were discovered</p>
            </div>
            <button className="more-button">
              <MoreHorizontal size={19} />
            </button>
          </div>
          <div className="source-list">
            <Source
              name="Google Search & Maps"
              count="42%"
              width="42"
              color="teal"
            />
            <Source name="LinkedIn" count="28%" width="28" color="blue" />
            <Source
              name="Facebook & Instagram"
              count="18%"
              width="18"
              color="violet"
            />
            <Source
              name="Company websites"
              count="12%"
              width="12"
              color="amber"
            />
          </div>
          <div className="source-foot">
            <Globe2 size={16} /> Multiple channels help widen the prospect list.
          </div>
        </section>
      </div>
      <section className="panel leads-panel">
        <div className="panel-head">
          <div>
            <h2>Recently discovered buyers</h2>
            <p>Latest records added to your buyer list</p>
          </div>
          <button className="text-button" onClick={onView}>
            View all buyers <ArrowUpRight size={15} />
          </button>
        </div>
        <BuyerTable buyers={buyers.slice(0, 5)} compact />
      </section>
      <div className="bottom-grid">
        <section className="panel workflow-panel">
          <div className="panel-head">
            <div>
              <h2>Workflow modules</h2>
              <p>Core stages in the export lead-generation process</p>
            </div>
          </div>
          <div className="module-list">
            <Module
              icon={Search}
              title="Buyer discovery"
              detail="Find prospects across online channels"
              state="Ready"
            />
            <Module
              icon={ShieldCheck}
              title="Email validation"
              detail="Check address formatting and quality"
              state="Review"
            />
            <Module
              icon={Sparkles}
              title="Gemini AI classification"
              detail="Group business and individual buyers"
              state="Planned"
            />
            <Module
              icon={Mail}
              title="Gmail sender"
              detail="Send personalized outreach"
              state="Planned"
            />
          </div>
        </section>
        <section className="panel quick-panel">
          <div className="panel-head">
            <div>
              <h2>Quick actions</h2>
              <p>Keep your pipeline moving</p>
            </div>
          </div>
          <button className="quick-action" onClick={onAdd}>
            <span className="quick-icon teal-bg">
              <Plus size={17} />
            </span>
            <span>
              <b>Add a buyer manually</b>
              <small>Create a new lead record</small>
            </span>
            <ArrowUpRight size={16} />
          </button>
          <button className="quick-action" onClick={onView}>
            <span className="quick-icon blue-bg">
              <Users size={17} />
            </span>
            <span>
              <b>Review buyer records</b>
              <small>Check contact and email status</small>
            </span>
            <ArrowUpRight size={16} />
          </button>
          <div className="compliance-note">
            <ShieldCheck size={17} />
            <span>
              Only contact relevant prospects and respect consent, recipient
              preferences and applicable anti-spam rules.
            </span>
          </div>
        </section>
      </div>
    </>
  );
}
function Metric({ title, value, change, icon: Icon, tone }) {
  return (
    <div className="metric-card">
      <div className={`metric-icon ${tone}`}>
        <Icon size={19} />
      </div>
      <div className="metric-title">{title}</div>
      <div className="metric-value">{value}</div>
      <div className="metric-change">{change}</div>
    </div>
  );
}
function Source({ name, count, width, color }) {
  return (
    <div className="source-row">
      <div className="source-label">
        <span>{name}</span>
        <b>{count}</b>
      </div>
      <div className="bar-track">
        <div className={`bar-fill ${color}`} style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}
function Module({ icon: Icon, title, detail, state }) {
  return (
    <div className="module-row">
      <div className="module-icon">
        <Icon size={16} />
      </div>
      <div className="module-text">
        <b>{title}</b>
        <span>{detail}</span>
      </div>
      <span className={`module-state ${state.toLowerCase()}`}>{state}</span>
    </div>
  );
}
export function BuyerPage({
  buyers,
  query,
  setQuery,
  statusFilter,
  setStatusFilter,
  onAdd,
  onExport,
  title,
}) {
  return (
    <section className="panel full-panel">
      <div className="table-toolbar">
        <div className="search-box">
          <Search size={16} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search company, contact, email or country..."
          />
        </div>
        <div className="toolbar-right">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option>All</option>
            <option>Verified</option>
            <option>Pending</option>
            <option>Invalid</option>
          </select>
          <button className="btn btn-light" onClick={onExport}>
            <Download size={15} /> Export
          </button>
          <button className="btn btn-primary" onClick={onAdd}>
            <Plus size={15} /> Add buyer
          </button>
        </div>
      </div>
      <div className="table-summary">
        <span>{buyers.length} buyer records</span>
        <span>
          <span className="live-dot" /> Showing sample workspace data
        </span>
      </div>
      <BuyerTable buyers={buyers} />
      {buyers.length === 0 && (
        <div className="empty-state">No buyer records match your search.</div>
      )}
    </section>
  );
}
function BuyerTable({ buyers, compact = false }) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>BUYER / COMPANY</th>
            <th>CONTACT & EMAIL</th>
            <th>COUNTRY</th>
            <th>BUYER TYPE</th>
            <th>EMAIL STATUS</th>
            {!compact && <th>SOURCE</th>}
          </tr>
        </thead>
        <tbody>
          {buyers.map((b) => (
            <tr key={b.id}>
              <td>
                <div className="company-cell">
                  <div className="company-avatar">{b.name.slice(0, 1)}</div>
                  <div>
                    <b>{b.name}</b>
                    <small>Added {b.date}</small>
                  </div>
                </div>
              </td>
              <td>
                <div className="contact-cell">
                  <b>{b.contact || "—"}</b>
                  <small>{b.email}</small>
                </div>
              </td>
              <td>
                <span className="country-cell">
                  <Globe2 size={14} />
                  {b.country || "—"}
                </span>
              </td>
              <td>
                <span className={`type-pill ${b.type.toLowerCase()}`}>
                  {b.type}
                </span>
              </td>
              <td>
                <Status status={b.status} />
              </td>
              {!compact && <td className="source-cell">{b.source}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function Status({ status }) {
  return (
    <span className={`status-pill ${status.toLowerCase()}`}>
      <i />
      {status}
    </span>
  );
}
export function WorkflowPage({ page, buyers }) {
  if (page === "Email campaigns")
    return (
      <section className="panel full-panel">
        <div className="panel-head">
          <div>
            <h2>Campaign activity</h2>
            <p>Sample campaign records for the buyer outreach workflow</p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() =>
              alert(
                "Campaign creation is a prototype action. Email sending is not connected.",
              )
            }
          >
            <Plus size={15} /> New campaign
          </button>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>CAMPAIGN</th>
                <th>AUDIENCE</th>
                <th>EMAILS SENT</th>
                <th>OPEN RATE</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {campaignRows.map((c) => (
                <tr key={c.name}>
                  <td>
                    <b>{c.name}</b>
                  </td>
                  <td>{c.audience}</td>
                  <td>{c.sent}</td>
                  <td>{c.open}</td>
                  <td>
                    <span className={`module-state ${c.status.toLowerCase()}`}>
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="compliance-note wide">
          <ShieldCheck size={17} /> Sending is not connected in this demo. Real
          campaigns should use consent-based, compliant outreach and respect
          Gmail sending limits.
        </div>
      </section>
    );
  const content =
    page === "Email validation"
      ? {
          icon: ShieldCheck,
          title: "Email quality review",
          desc: "A syntax check can flag malformed addresses, but it cannot guarantee that an inbox exists.",
          items: [
            [
              "Verified",
              buyers.filter((b) => b.status === "Verified").length,
              "Addresses marked as verified in sample data",
            ],
            [
              "Pending",
              buyers.filter((b) => b.status === "Pending").length,
              "Need further review",
            ],
            [
              "Invalid",
              buyers.filter((b) => b.status === "Invalid").length,
              "Do not include in outreach",
            ],
          ],
        }
      : page === "AI classification"
        ? {
            icon: Sparkles,
            title: "Buyer classification",
            desc: "Organize prospects into business buyers and individual buyers. Uncertain classifications should be reviewed by a person.",
            items: [
              [
                "Business buyers",
                buyers.filter((b) => b.type === "Business").length,
                "Retailers, studios, distributors and wholesalers",
              ],
              [
                "Individual buyers",
                buyers.filter((b) => b.type === "Individual").length,
                "Personal buyers and independent customers",
              ],
              ["Needs review", 1, "Example review queue — sample value"],
            ],
          }
        : page === "Reports"
          ? {
              icon: BarChart3,
              title: "Reporting snapshot",
              desc: "A summary of buyer pipeline and outreach activity. Figures shown here are illustrative sample data.",
              items: [
                [
                  "Total buyer records",
                  buyers.length,
                  "Current sample buyer list",
                ],
                [
                  "Verified email addresses",
                  buyers.filter((b) => b.status === "Verified").length,
                  "Email status records",
                ],
                ["Emails sent", 60, "Illustrative campaign activity"],
              ],
            }
          : page === "Buyer discovery"
            ? {
                icon: Search,
                title: "Buyer discovery",
                desc: "Search public online sources for relevant importers, wholesalers, retailers, wellness stores and distributors.",
                items: [
                  ["Google Search & Maps", 42, "Example source share"],
                  ["LinkedIn", 28, "Example source share"],
                  [
                    "Directories & websites",
                    30,
                    "Example combined source share",
                  ],
                ],
              }
            : {
                icon: Settings,
                title: "Workspace settings",
                desc: "Configuration placeholders for the proposed workflow.",
                items: [
                  ["Buyer storage", "buyers.csv", "Buyer and contact records"],
                  [
                    "Email history",
                    "sent_log.csv",
                    "Outreach tracking history",
                  ],
                  [
                    "Duplicate check",
                    "Enabled",
                    "Check sending history before another campaign",
                  ],
                ],
              };
  const Icon = content.icon;
  return (
    <>
      <section className="panel workflow-hero">
        <div className="workflow-hero-icon">
          <Icon size={24} />
        </div>
        <div>
          <span className="eyebrow">WORKFLOW MODULE</span>
          <h2>{content.title}</h2>
          <p>{content.desc}</p>
        </div>
      </section>
      <div className="metric-grid three">
        {content.items.map((it, i) => (
          <div className="metric-card" key={it[0]}>
            <div className="metric-title">{it[0]}</div>
            <div className="metric-value small-value">{it[1]}</div>
            <div className="metric-change">{it[2]}</div>
          </div>
        ))}
      </div>
      <section className="panel implementation-panel">
        <div className="panel-head">
          <div>
            <h2>Implementation status</h2>
            <p>What this prototype currently demonstrates</p>
          </div>
        </div>
        <div className="implementation-list">
          <div>
            <CircleCheck size={17} />
            <span>
              <b>Dashboard interface</b>
              <small>
                Navigation, summary cards, buyer table and responsive layout
              </small>
            </span>
            <em>Included</em>
          </div>
          <div>
            <CircleCheck size={17} />
            <span>
              <b>Sample buyer records</b>
              <small>Search, filter, add a record and export CSV</small>
            </span>
            <em>Included</em>
          </div>
          <div>
            <Clock3 size={17} />
            <span>
              <b>External integrations</b>
              <small>
                Live buyer scraping, Gemini API, Gmail sending and persistent
                database
              </small>
            </span>
            <em>Not connected</em>
          </div>
        </div>
      </section>
    </>
  );
}
