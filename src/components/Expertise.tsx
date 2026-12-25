import React from "react";
import '@fortawesome/free-regular-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChartBar, faDatabase, faBrain } from '@fortawesome/free-solid-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const labelsFirst = [
    "Python (Pandas, NumPy, statsmodels)",
    "SQL (Oracle SQL, PostgreSQL, MySQL)",
    "Power Query (M)",
    "Excel (Advanced, VBA)",
    "ETL & Data Reconciliation",
    "Unstructured Data (pdfplumber, Regex)"
];

const labelsSecond = [
    "Power BI (Desktop & Report Builder)",
    "Looker",
    "Tableau",
    "DAX",
    "SSRS",
    "Redash & Metabase",
    "Streamlit",
    "Matplotlib & Seaborn"
];

const labelsThird = [
    "Scikit-Learn",
    "Time Series Forecasting (ARIMA)",
    "TensorFlow & Keras",
    "PyTorch",
    "Transformers & LSTMs",
    "NLP & Computer Vision",
    "Heuristic Optimisation"
];

function Expertise() {
    return (
        <div className="container" id="expertise">
            <div className="skills-container">
                <h1>Expertise</h1>
                <div className="skills-grid">
                    <div className="skill">
                        <FontAwesomeIcon icon={faDatabase} size="3x" />
                        <h3>Data Analytics</h3>
                        <p>
                            I turn complex operational, financial, and geospatial datasets into clean, reliable data pipelines and actionable insights. From SQL refactoring and end-to-end reconciliation to unstructured PDF extraction and marketplace funnel analysis, I ensure stakeholders can trust the numbers behind every decision.
                        </p>
                        <div className="flex-chips">
                            <span className="chip-title">Tech stack:</span>
                            {labelsFirst.map((label, index) => (
                                <Chip key={index} className='chip' label={label} />
                            ))}
                        </div>
                    </div>

                    <div className="skill">
                        <FontAwesomeIcon icon={faChartBar} size="3x" />
                        <h3>Data Visualisation & BI</h3>
                        <p>
                            I build production-ready dashboards, paginated reports, and interactive web tools that make complex data easy to explore and act on. My experience spans enterprise BI migrations (Oracle Hyperion and SAP BOXI to Power BI), self-serve operational reporting, and lightweight Streamlit prototypes.
                        </p>
                        <div className="flex-chips">
                            <span className="chip-title">Tech stack:</span>
                            {labelsSecond.map((label, index) => (
                                <Chip key={index} className='chip' label={label} />
                            ))}
                        </div>
                    </div>

                    <div className="skill">
                        <FontAwesomeIcon icon={faBrain} size="3x" />
                        <h3>Data Science & AI</h3>
                        <p>
                            I develop predictive models, time-series forecasts, and automation tools tailored to real-world operational problems. Backed by an MSc in Artificial Intelligence, I work across classical ML, deep learning (Transformers, LSTMs), NLP, and constraint-based optimisation.
                        </p>
                        <div className="flex-chips">
                            <span className="chip-title">Tech stack:</span>
                            {labelsThird.map((label, index) => (
                                <Chip key={index} className='chip' label={label} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Expertise;