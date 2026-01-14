import streamlit as st
import requests
import json

# Page Configuration
st.set_page_config(
    page_title="Competitor Intelligence Dashboard",
    page_icon="🎯",
    layout="wide"
)

# Custom Styling
st.markdown("""
    <style>
    .main {
        background-color: #f8f9fa;
    }
    .stMetric {
        background-color: #ffffff;
        padding: 15px;
        border-radius: 10px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }
    .pillar-card {
        padding: 15px;
        border-radius: 8px;
        border-left: 5px solid #007bff;
        margin-bottom: 10px;
        background-color: white;
    }
    </style>
    """, unsafe_allow_html=True)

# Sidebar for Config
st.sidebar.title("Settings ⚙️")
api_url = st.sidebar.text_input("Orchestrator API URL", value="http://localhost:8001/discover-and-analyze")
st.sidebar.info("Ensure both the Analysis API (8000) and Orchestrator API (8001) are running.")

# Header
st.title("🎯 Competitor Intelligence Dashboard")
st.markdown("Enter a company or project name to discover top competitors and generate deep 6-pillar AI reports.")

# Input Section
target_project = st.text_input("Enter Project/Company Name:", placeholder="e.g., OpenAI, Tesla, Stripe")

if st.button("Generate Competitive Analysis", type="primary"):
    if not target_project:
        st.error("Please enter a project name.")
    else:
        with st.spinner(f"🔍 Searching for competitors of {target_project} and generating reports... This may take a minute."):
            try:
                # Call the Orchestrator API
                response = requests.post(
                    api_url, 
                    json={"project_name": target_project},
                    timeout=300 # High timeout for multi-agent synthesis
                )
                
                if response.status_code == 200:
                    data = response.json()
                    
                    # Dashboard Summary
                    st.success(f"Analysis Complete for {target_project}!")
                    
                    cols = st.columns(len(data['competitors_identified']))
                    for i, comp_name in enumerate(data['competitors_identified']):
                        cols[i].metric("Competitor Found", comp_name)

                    st.divider()

                    # Detailed Reports Section
                    st.header("📋 Detailed Competitor Reports")
                    
                    # Create Tabs for each competitor
                    tabs = st.tabs(data['competitors_identified'])

                    for i, report in enumerate(data['detailed_analysis']):
                        with tabs[i]:
                            if "error" in report:
                                st.error(f"Could not analyze {report.get('company', 'Unknown')}: {report['error']}")
                                continue

                            st.subheader(f"Analysis: {report['company_name']}")
                            
                            # Row 1: Identity & Moat
                            col1, col2 = st.columns(2)
                            with col1:
                                st.subheader("🔹 Strategic Identity")
                                st.write(f"**Niche:** {report['strategic_identity']['sub_sector']}")
                                st.write(f"**Value Prop:** {report['strategic_identity']['value_proposition']}")
                                st.write(f"**Reach:** {report['strategic_identity']['reach']}")

                            with col2:
                                st.subheader("🛡️ Product Moat")
                                st.write(f"**IP/Patents:** {report['product_moat']['ip_audit']}")
                                st.write(f"**Technical USP:** {report['product_moat']['technical_usp']}")
                                st.write("**Key Claims:**")
                                for claim in report['product_moat']['claims']:
                                    st.write(f"- {claim}")

                            st.divider()

                            # Row 2: Financials & Human Capital
                            col3, col4 = st.columns(2)
                            with col3:
                                st.subheader("💰 Financial Footprint")
                                st.write(f"**Funding Velocity:** {report['financial_footprint']['funding_velocity']}")
                                st.write(f"**Investor Pedigree:** {report['financial_footprint']['investor_pedigree']}")
                                st.write(f"**Est. Monthly Burn:** {report['financial_footprint']['burn_estimate']}")
                                st.write("**Milestones:**")
                                for m in report['financial_footprint']['traction_milestones']:
                                    st.write(f"- {m}")

                            with col4:
                                st.subheader("👥 Human Capital")
                                st.write(f"**Founder Fit:** {report['human_capital']['founder_market_fit']}")
                                st.write(f"**Sentiment/Churn:** {report['human_capital']['sentiment_churn']}")
                                st.write("**Leadership Gaps:**")
                                for gap in report['human_capital']['leadership_gaps']:
                                    st.write(f"- {gap}")

                            st.divider()

                            # Row 3: Momentum & Risk
                            col5, col6 = st.columns(2)
                            with col5:
                                st.subheader("📈 Momentum")
                                st.write(f"**Partnerships:** {report['momentum']['partnership_velocity']}")
                                st.write(f"**Media Sentiment:** {report['momentum']['media_sentiment']}")
                                st.write("**Social Proof:**")
                                for sp in report['momentum']['social_proof']:
                                    st.write(f"- {sp}")

                            with col6:
                                st.subheader("⚠️ Risk Assessment")
                                st.write(f"**Concentration Risk:** {report['risk_assessment']['concentration_risk']}")
                                st.write("**Negative Signals:**")
                                for sig in report['risk_assessment']['negative_signals']:
                                    st.write(f"- {sig}")

                else:
                    st.error(f"API Error: {response.status_code} - {response.text}")
            
            except Exception as e:
                st.error(f"Connection Error: Is the Orchestrator API (8001) running? \n\nDetails: {e}")

# Footer
st.markdown("---")
st.caption("Powered by Gemini 2.0 Flash, Serper.dev, and your Company Analysis Agent.")