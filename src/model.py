from pathlib import Path
import pandas as pd
from sklearn.datasets import fetch_openml
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LinearRegression, Ridge
from sklearn.metrics import mean_squared_error, r2_score

FEATURE_COLUMNS = [
    "CRIM", "ZN", "INDUS", "CHAS", "NOX", "RM",
    "AGE", "DIS", "RAD", "TAX", "PTRATIO", "LSTAT"
]

def load_dataset():
    """Fetch the original Boston Housing dataset from OpenML."""
    bunch = fetch_openml(name="boston", version=1, as_frame=True, parser="auto")
    frame = bunch.frame.copy()
    target_name = "MEDV" if "MEDV" in frame.columns else bunch.target.name
    # Exclude B: a historically problematic race-related variable.
    X = frame[FEATURE_COLUMNS].apply(pd.to_numeric, errors="coerce")
    y = pd.to_numeric(frame[target_name], errors="coerce")
    valid = X.notna().all(axis=1) & y.notna()
    return X.loc[valid].reset_index(drop=True), y.loc[valid].reset_index(drop=True)

def build_pipeline(estimator):
    return Pipeline([
        ("scaler", StandardScaler()),
        ("regressor", estimator)
    ])

def load_or_train_model():
    X, y = load_dataset()
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )
    models = {
        "Linear Regression": build_pipeline(LinearRegression()),
        "Ridge Regression": build_pipeline(Ridge(alpha=1.0))
    }
    for model in models.values():
        model.fit(X_train, y_train)
    return models, X_test, y_test, X_train, y_train

def evaluate_model(model, X_test, y_test):
    prediction = model.predict(X_test)
    return {
        "rmse": mean_squared_error(y_test, prediction) ** 0.5,
        "r2": r2_score(y_test, prediction)
    }
  
