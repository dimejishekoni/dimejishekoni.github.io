import React from "react";
import '@fortawesome/free-regular-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faGraduationCap } from '@fortawesome/free-solid-svg-icons';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import '../assets/styles/Timeline.scss';

function Timeline() {
  return (
    <div id="history">
      <div className="items-container">
        <h1>Career History</h1>
        <VerticalTimeline>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
            contentArrowStyle={{ borderRight: '7px solid white' }}
            date="2025 - Present"
            iconStyle={{ background: '#5000ca', color: '#fff' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Data Analyst</h3>
            <h4 className="vertical-timeline-element-subtitle">Transport for London</h4>
            <p>
              Migrating enterprise operational and financial reports (Oracle Hyperion &amp; SAP BOXI to Power BI Reports), refactoring Oracle SQL pipelines, and automating safety critical rostering with Python &amp; Streamlit, cutting preparation time from ~2 hours to under a minute.
            </p>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
            contentArrowStyle={{ borderRight: '7px solid white' }}
            date="2023 - 2026"
            iconStyle={{ background: '#5000ca', color: '#fff' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Co-Founder &amp; Data Analyst</h3>
            <h4 className="vertical-timeline-element-subtitle">Conductor Technology International</h4>
            <p>
              Built the driver–passenger matching algorithm, SQL funnel dashboards (Redash, Metabase) for a 25,000+-download mobility platform, and a geospatial Commute Map surfacing 3,600+ potential route pairings to guide marketing spend and driver outreach.
            </p>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--education"
            contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
            contentArrowStyle={{ borderRight: '7px solid white' }}
            date="2022 - 2024"
            iconStyle={{ background: '#5000ca', color: '#fff' }}
            icon={<FontAwesomeIcon icon={faGraduationCap} />}
          >
            <h3 className="vertical-timeline-element-title">MSc Artificial Intelligence &amp; Adaptive Systems</h3>
            <h4 className="vertical-timeline-element-subtitle">University of Sussex</h4>
            <p>
              Dissertation on real-time sign-to-text translation (94,000+ parquet files of 3D landmark data), achieving a 15% relative accuracy gain using Transformer architectures over LSTM baselines in TensorFlow.
            </p>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
            contentArrowStyle={{ borderRight: '7px solid white' }}
            date="2019 - 2022"
            iconStyle={{ background: '#5000ca', color: '#fff' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Data Analyst (Infrastructure Projects)</h3>
            <h4 className="vertical-timeline-element-subtitle">Mota-Engil, Nigeria</h4>
            <p>
              Analysed fleet performance for 200+ construction assets on the $1.9B Kano-Maradi Railway project, building ARIMA time-series forecasting models in Python and Excel operational dashboards to reduce downtime.
            </p>
          </VerticalTimelineElement>
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;