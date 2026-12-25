import React from "react";
import mitron from '../assets/images/projects/mitron_bank.png';
import bi360 from '../assets/images/projects/bi360.png';
import excel from '../assets/images/projects/excel.png';
import foodtech from '../assets/images/projects/FoodTech.png';
import slr from '../assets/images/projects/slr.png';
// TODO: Add your screenshot of the UK Commuting dashboard and uncomment this line:
import ukCommuting from '../assets/images/projects/uk_commuting.png';
import '../assets/styles/Project.scss';

function Project() {
    return (
        <div className="projects-container" id="projects">
            <h1>Featured Projects</h1>
            <div className="projects-grid">
                {/* 2026 Flagship: Power BI */}
                <div className="project">
                    <a
                        href="https://app.powerbi.com/view?r=eyJrIjoiODcwODg1ZDYtNTRlNi00NGEyLWE1NWMtNjJjNDI2NTI5ZmYyIiwidCI6IjNkYmJiY2QxLTljOTgtNGJjZS1hNjZlLWQwOGRjODE2YzQwYiJ9"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <img src={ukCommuting} className="zoom" alt="UK Commuting Patterns Power BI Analysis" width="100%" />
                    </a>
                    <a
                        href="https://app.powerbi.com/view?r=eyJrIjoiODcwODg1ZDYtNTRlNi00NGEyLWE1NWMtNjJjNDI2NTI5ZmYyIiwidCI6IjNkYmJiY2QxLTljOTgtNGJjZS1hNjZlLWQwOGRjODE2YzQwYiJ9"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <h2>UK Commuting Patterns Power BI Analysis</h2>
                    </a>
                    <p>
                        5-page interactive Power BI report analysing ONS Census 2021 commuting data across 331 Lower Tier Local Authorities (mode share, distance profiling, Underground access, and carpooling opportunity scoring). Built with Python data pipelines, uncovering a strong negative correlation (r = -0.68) between Underground access and car commuting.
                    </p>
                </div>

                <div className="project">
                    <a
                        href="https://app.powerbi.com/view?r=eyJrIjoiMzkzNjkxMjgtNmI0Ny00ZDIyLWI1MTgtYmNiOTMyOGMyMzRiIiwidCI6ImM2ZTU0OWIzLTVmNDUtNDAzMi1hYWU5LWQ0MjQ0ZGM1YjJjNCJ9"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <img src={bi360} className="zoom" alt="Business Insight 360 Power BI Dashboard" width="100%" />
                    </a>
                    <a
                        href="https://app.powerbi.com/view?r=eyJrIjoiMzkzNjkxMjgtNmI0Ny00ZDIyLWI1MTgtYmNiOTMyOGMyMzRiIiwidCI6ImM2ZTU0OWIzLTVmNDUtNDAzMi1hYWU5LWQ0MjQ0ZGM1YjJjNCJ9"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <h2>Business Insight 360 (Power BI)</h2>
                    </a>
                    <p>
                        Multi-department Power BI suite covering Finance, Sales, Supply Chain, Marketing, and Executive operations—turning fragmented operational data into self-serve KPI dashboards for faster decision-making.
                    </p>
                </div>
                
                <div className="project">
                    <a href="https://github.com/dimejishekoni/Sign_To_Text" target="_blank" rel="noreferrer">
                        <img src={slr} className="zoom" alt="Sign Language Translation to Text" width="100%" />
                    </a>
                    <a href="https://github.com/dimejishekoni/Sign_To_Text" target="_blank" rel="noreferrer">
                        <h2>Sign Language Translation to Text (Deep Learning)</h2>
                    </a>
                    <p>
                        Comparative study of Transformer vs. LSTM architectures in Python and TensorFlow across 94,000+ parquet files of 3D landmark data. Reduced input dimensionality by 50% while achieving a 15% relative accuracy improvement with Transformers over LSTM baselines.
                    </p>
                </div>

                <div className="project">
                    <a href="https://github.com/dimejishekoni/FoodTech-A-B-Test" target="_blank" rel="noreferrer">
                        <img src={foodtech} className="zoom" alt="A/B Test Analysis on FoodTech Company" width="100%" />
                    </a>
                    <a href="https://github.com/dimejishekoni/FoodTech-A-B-Test" target="_blank" rel="noreferrer">
                        <h2>A/B Test Analysis on FoodTech Company</h2>
                    </a>
                    <p>
                        Statistical evaluation of a UK foodtech company’s A/B test on menu card image sizes—measuring user experience, decision speed, and order conversion rates to guide product rollout decisions.
                    </p>
                </div>

                <div className="project">
                    <a href="https://mavenanalytics.io/project/24843" target="_blank" rel="noreferrer">
                        <img src={mitron} className="zoom" alt="Mitron Bank Credit Card Analysis" width="100%" />
                    </a>
                    <a href="https://mavenanalytics.io/project/24843" target="_blank" rel="noreferrer">
                        <h2>Strategic Insight for Mitron Bank Credit Card Line</h2>
                    </a>
                    <p>
                        Analysed 4,000 customers across five cities to uncover online spending patterns and customer segments, translating findings into targeted product-feature and market-entry recommendations.
                    </p>
                </div>


                <div className="project">
                    <a href="https://github.com/dimejishekoni/Excel-Sales-Finance-Analytics" target="_blank" rel="noreferrer">
                        <img src={excel} className="zoom" alt="Sales and Financial Analytics Report in Excel" width="100%" />
                    </a>
                    <a href="https://github.com/dimejishekoni/Excel-Sales-Finance-Analytics" target="_blank" rel="noreferrer">
                        <h2>Sales &amp; Financial Analytics Report (Excel)</h2>
                    </a>
                    <p>
                        Automated FMCG reporting built with PivotTables, Power Query, and DAX to track customer discounts, negotiation levers, and untapped markets—equipping sales teams with actionable margin insights.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Project;