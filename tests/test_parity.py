import json
import sqlite3
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import run_pipeline as pipeline


class ParityTests(unittest.TestCase):
    def test_three_regions(self):
        db = sqlite3.connect(Path(pipeline.DB_PATH).as_uri() + "?mode=ro", uri=True)
        self.addCleanup(db.close)
        payload = dict(draws=pipeline.export_compact_draws(db), windows=pipeline.DEFAULT_REGION_WINDOWS)
        result = subprocess.check_output(["node", "tests/tune.js"], cwd=ROOT,
                                         input=json.dumps(payload).encode())
        for region, metrics in json.loads(result).items():
            draws = pipeline.load_draws_by_region(db, region)
            expected = pipeline.analyze_region(draws, region)["autoTunedWeights"]
            self.assertEqual(metrics.pop("weights"), expected["bestWeightsPct"], region)
            for key, value in metrics.items():
                self.assertEqual(value, expected[key], (region, key))
