import streamlit as st
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from src.model import load_or_train_model, FEATURE_COLUMNS, load_dataset, evaluate_model

st.set_page_config(page_title="Boston Housing Price Estimator", page_icon="🏡", layout="wide")

st.title("🏡 Boston Housing Price Estimator")
st.caption("An educational machine-learning project using Linear Regression and Ridge Regression.")

with st.sidebar:
    st.header("Model settings")
    model_choice = st.selectbox("Choose prediction model", ["Linear Regression", "Ridge Regression"])
    st.markdown("---")
    st.caption("Dataset: Boston Housing (506 records). This dataset is historical and should be used for education, not real-world property valuation.")

@st.cache_resource
def get_models():
    return load_or_train_model()

try:
    models, X_test, y_test, X_train, y_train = get_models()
except Exception as exc:
    st.error("Could not load the Boston Housing dataset. Check your internet connection and try again.")
    st.code(str(exc))
    st.stop()

model = models[model_choice]
metrics = evaluate_model(model, X_test, y_test)

st.subheader("Model performance")
c1, c2, c3 = st.columns(3)
c1.metric("RMSE", f"${metrics['rmse']:.2f}k")
c2.metric("R² score", f"{metrics['r2']:.3f}")
c3.metric("Test records", str(len(y_test)))

st.markdown("---")
left, right = st.columns([1, 1])
with left:
    st.subheader("Estimate a house price")
    st.write("Adjust the property and neighbourhood characteristics below.")
    defaults = {
        "CRIM": 0.1, "ZN": 0.0, "INDUS": 7.0, "CHAS": 0,
        "NOX": 0.5, "RM": 6.0, "AGE": 60.0, "DIS": 4.0,
        "RAD": 4, "TAX": 300, "PTRATIO": 18.0, "LSTAT": 12.0
    }
    values = {}
    for col in FEATURE_COLUMNS:
        if col == "CHAS":
            values[col] = st.selectbox("CHAS — bounds Charles River", [0, 1], index=0)
        elif col in ("RAD", "TAX"):
            values[col] = st.number_input(col, value=int(defaults[col]), step=1)
        else:
            values[col] = st.number_input(col, value=float(defaults[col]), format="%.3f")
    if st.button("Predict estimated price", type="primary", use_container_width=True):
        row = pd.DataFrame([values], columns=FEATURE_COLUMNS)
        prediction = float(model.predict(row)[0])
        st.success(f"Estimated median home value: ${prediction:.2f} thousand")
        st.caption("This is a model estimate from a historical dataset, not a current market quote.")

with right:
    st.subheader("Actual vs predicted")
    predictions = model.predict(X_test)
    fig, ax = plt.subplots(figsize=(7, 5))
    ax.scatter(y_test, predictions, alpha=0.7)
    low = min(float(y_test.min()), float(np.min(predictions)))
    high = max(float(y_test.max()), float(np.max(predictions)))
    ax.plot([low, high], [low, high], linestyle="--")
    ax.set_xlabel("Actual value ($1,000s)")
    ax.set_ylabel("Predicted value ($1,000s)")
    ax.set_title("Actual vs predicted house values")
    st.pyplot(fig)
    plt.close(fig)

st.markdown("---")
tab1, tab2 = st.tabs(["Residual plot", "Feature coefficients"])
with tab1:
    residuals = y_test - model.predict(X_test)
    fig, ax = plt.subplots(figsize=(9, 4))
    ax.scatter(model.predict(X_test), residuals, alpha=0.7)
    ax.axhline(0, linestyle="--")
    ax.set_xlabel("Predicted value ($1,000s)")
    ax.set_ylabel("Residual ($1,000s)")
    ax.set_title("Residual plot")
    st.pyplot(fig)
    plt.close(fig)
with tab2:
    coef = pd.Series(model.named_steps["regressor"].coef_, index=FEATURE_COLUMNS).sort_values()
    fig, ax = plt.subplots(figsize=(9, 5))
    coef.plot(kind="barh", ax=ax)
    ax.set_title(f"{model_choice} — feature coefficients")
    ax.set_xlabel("Coefficient (standardized feature scale)")
    st.pyplot(fig)
    plt.close(fig)

st.info("Educational note: The original Boston dataset has well-documented ethical limitations. The historically sensitive B variable is excluded from model training. Do not use this model for lending, housing access, or real estate decisions.")
