import datetime as dt
import sqlite3
import sys
import unittest
from pathlib import Path
from unittest.mock import Mock, patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import crawler as c


class CrawlTests(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        self.addCleanup(self.db.close)
        self.db.execute("CREATE TABLE traditional_draws(draw_date,region,station,prizes_json,source,updated_at)")
        self.day = dt.date(2025, 1, 2)
        self.stations = c.get_stations_for_date("mn", self.day)
        self.prizes = dict(DB=["000000"], G1=["00000"], G2=["00000"], G3=["00000"]*2,
                           G4=["00000"]*7, G5=["0000"], G6=["0000"]*3, G7=["000"], G8=["00"])

    def record(self, station):
        return dict(draw_date=self.day.isoformat(), region="mn", station=station,
                    source="fixture", prizes=self.prizes)

    def test_partial_sources(self):
        a, b, last = map(self.record, self.stations)
        invalid = dict(last, prizes=dict(self.prizes, G4=["00000"]))
        with patch.object(c, "fetch_html", return_value=None), \
             patch.object(c, "parse_minhngoc_mn_mt", return_value=[a, invalid, self.record("wrong")]), \
             patch.object(c, "parse_xoso_com_vn_fallback", return_value=[b, dict(last, draw_date="2024-01-01")]), \
             patch.object(c, "parse_xosodaiphat_fallback", return_value=[last]):
            self.assertEqual(c.crawl_date(self.db, self.day, 0), 3)
            self.assertTrue(c.has_complete_results(self.db, self.day, ["mn"])[0])
            self.assertEqual(c.crawl_date(self.db, self.day, 0), 0)
            self.db.execute("UPDATE traditional_draws SET prizes_json = ?", ("{}",))
            self.assertFalse(c.has_complete_results(self.db, self.day, ["mn"])[0])

    def test_disconnected(self):
        session = Mock()
        session.get.side_effect = TimeoutError("offline")
        with patch.object(c, "_get_session", return_value=session), patch.object(c.time, "sleep"):
            self.assertIsNone(c.fetch_html("fixture", retries=1))
            self.assertEqual(session.get.call_count, 2)
