from flask import Flask, jsonify
from services.stock_data import get_company_info, get_annual_net_income
from services.exceptions import InvalidTickerError, StockServiceError
import re

app = Flask(__name__)


@app.get("/health")
def health():
    return jsonify({"status": "OK"}), 200


@app.get("/stocks/<ticker>")
def get_stock(ticker):
    ticker = ticker.strip().upper()

    if not re.fullmatch(r"[A-Z0-9.-]{1,15}", ticker):
        return jsonify({"error": "Invalid ticker format"}), 400

    try:
        company = get_company_info(ticker)
        income = get_annual_net_income(ticker)

        return jsonify({
            **company,
            "annualNetIncome": income
        }), 200

    except InvalidTickerError as error:
        return jsonify({"error": str(error)}), 404

    except StockServiceError as error:
        return jsonify({"error": str(error)}), 503


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001)

    