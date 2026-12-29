# Boston Housing Price Estimator

A beginner-friendly machine-learning project that estimates historical Boston-area median house values using Linear Regression and Ridge Regression.

## Features
- Two regression models: Linear Regression and Ridge Regression
- Standardized numerical features
- Train/test split with a fixed random seed
- RMSE and R² evaluation
- Interactive prediction form
- Actual-versus-predicted chart
- Residual plot
- Feature coefficient chart

## Tech stack
Python, Pandas, NumPy, Scikit-learn, Matplotlib, Streamlit.

## Dataset
The app downloads the historical Boston Housing dataset from OpenML the first time it runs. An internet connection is required for the initial download.

The original dataset has documented ethical limitations. The historically sensitive `B` variable is deliberately excluded. This project is for learning regression concepts only and must not be used for real-world housing, lending, or access decisions.

## Run locally

1. Install Python 3.10 or newer.
2. Open a terminal in this project folder.
3. Create and activate a virtual environment:

   **Windows**
   ```bash
   py -m venv .venv
   .venv\Scripts\activate
   ```

   **macOS / Linux**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   ```

4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. Start the app:
   ```bash
   streamlit run app.py
   ```

6. Open the local URL printed in the terminal (usually `http://localhost:8501`).

## Project structure

```text
boston_housing_price_estimator/
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
├── data/
├── models/
└── src/
    ├── __init__.py
    └── model.py
```

## Model evaluation
- **RMSE**: typical prediction error, in thousands of dollars.
- **R²**: proportion of target variation explained by the model.

Results depend on the dataset version and train/test split. The app calculates metrics when it runs rather than hardcoding example scores.
.
