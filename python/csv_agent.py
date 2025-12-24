import warnings
warnings.filterwarnings(
    "ignore",
    category=UserWarning,
    module="langchain_core._api.deprecation"
)

from pathlib import Path
import pandas as pd
import os
import sys
import json
from dotenv import load_dotenv

from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_experimental.agents.agent_toolkits import (
    create_pandas_dataframe_agent,
)

load_dotenv()

def run_agent(question: str):
    BASE_DIR = Path(__file__).resolve().parent
    CSV_PATH = BASE_DIR.parent / "data" / "salaries_2023.csv"

    df = pd.read_csv(CSV_PATH).fillna(0)

    llm = ChatGoogleGenerativeAI(
        model="gemini-2.5-flash",
        temperature=0,
        google_api_key=os.getenv("GEMINI_API_KEY")
    )

    agent = create_pandas_dataframe_agent(
        llm=llm,
        df=df,
        verbose=False,
        allow_dangerous_code=True
    )

    result = agent.invoke(question)

    return {
        "answer": result.get("output", result),
    }


# ---- CLI entrypoint (important for Node.js) ----
if __name__ == "__main__":
    question = sys.argv[1] if len(sys.argv) > 1 else ""
    output = run_agent(question)
    print(json.dumps(output))
