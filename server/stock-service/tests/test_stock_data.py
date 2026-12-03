from unittest.mock import patch, MagicMock

import pandas as pd
import pytest

from services.stock_data import (
    get_company_info,
    get_annual_net_income
)

from services.exceptions import InvalidTickerError


@patch("services.stock_data.yf.Ticker")
def test_company_information(mock_ticker):
    stock = MagicMock()

    stock.info = {
        "longName": "Apple Inc.",
        "industry": "Consumer Electronics",
        "trailingPE": 20
    }

    mock_ticker.return_value = stock

    result = get_company_info("aapl")

    assert result["ticker"] == "AAPL"
    assert result["companyName"] == "Apple Inc."
    assert result["peRatio"] == 20


@patch("services.stock_data.yf.Ticker")
def test_invalid_ticker(mock_ticker):
    stock = MagicMock()
    stock.info = {"symbol": "INVALID"}

    mock_ticker.return_value = stock

    with pytest.raises(InvalidTickerError):
        get_company_info("INVALID")


@patch("services.stock_data.yf.Ticker")
def test_annual_net_income(mock_ticker):
    stock = MagicMock()

    stock.income_stmt = pd.DataFrame(
        [[125, 100]],
        index=["Net Income"],
        columns=pd.to_datetime([
            "2026-09-30",
            "2025-09-30"
        ])
    )

    mock_ticker.return_value = stock

    result = get_annual_net_income("AAPL")

    assert result["recentYear"] == 2026
    assert result["previousYear"] == 2025
    assert result["recentNetIncome"] == 125
    assert result["previousNetIncome"] == 100


@patch("services.stock_data.yf.Ticker")
def test_missing_income_statement(mock_ticker):
    stock = MagicMock()
    stock.income_stmt = pd.DataFrame()

    mock_ticker.return_value = stock

    assert get_annual_net_income("AAPL") is None


@patch("services.stock_data.yf.Ticker")
def test_insufficient_income_history(mock_ticker):
    stock = MagicMock()

    stock.income_stmt = pd.DataFrame(
        [[125]],
        index=["Net Income"],
        columns=pd.to_datetime(["2026-09-30"])
    )

    mock_ticker.return_value = stock

    assert get_annual_net_income("AAPL") is None