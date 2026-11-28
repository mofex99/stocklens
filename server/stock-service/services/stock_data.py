import math 
import yfinance as yf
import pandas as pd


# retrieve company information
def get_company_info(ticker):
    ticker = ticker.strip().upper()

    stock = yf.Ticker(ticker)
    info = stock.info

    return {
        "ticker": ticker,
        "companyName": info.get("longName"),
        "industry": info.get("industry"),
        "peRatio": info.get("trailingPE")
    }


# retrieve annual net income using pandas dataframe
def get_annual_net_income(ticker):
    ticker = ticker.strip().upper()

    stock = yf.Ticker(ticker)
    income_statement = stock.income_stmt

    if income_statement.empty:
        return None

    if "Net Income" not in income_statement.index:
        return None

    net_income = income_statement.loc["Net Income"]
    net_income = net_income.sort_index(ascending=False)

    if len(net_income) < 2:
        return None

    # make sure the comparisons are consecutive fiscal years
    if net_income.index[0].year - net_income.index[1].year != 1:
        return None

    recent = net_income.iloc[0]
    previous = net_income.iloc[1]

    if pd.isna(recent) or pd.isna(previous):
        return None

    if not math.isfinite(recent) or not math.isfinite(previous):
        return None

    return {
        "recentYear": net_income.index[0].year,
        "previousYear": net_income.index[1].year,
        "recentNetIncome": float(recent),
        "previousNetIncome": float(previous)
    }
