import sys
import unittest
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
import analytics_engine as engine


class ScoringTests(unittest.TestCase):
    draws = [['12'], ['77', '13', '77'], ['12']]
    weights = dict(freq=.30, cycle=.25, cond=.25, recent=.20)

    def score(self, tails, **kwargs):
        return engine._score_2d_slice(self.draws, list(map(set, self.draws)), tails,
                                      self.weights, **kwargs)

    def test_head_fallback_counts_each_period_once(self):
        scores = self.score(['12', '13', '12'])
        self.assertEqual(next(x['condPct'] for x in scores if x['num'] == '77'), 33)

    def test_tuning_preserves_full_ranking(self):
        features = []
        tails = ['12', '13', '12']
        self.score(tails, tune_features=features)
        ranked = sorted(features, key=lambda x: (engine._weighted_score(self.weights, x[3]),
                                                  x[1], x[2]), reverse=True)
        self.assertEqual([x[0] for x in ranked], [x['num'] for x in self.score(tails)])

    def test_one_feature_pass_per_period(self):
        draws = self.draws * 10
        with patch.object(engine, '_score_2d_slice', wraps=engine._score_2d_slice) as score:
            result = engine.auto_tune_weights_walkforward(
                draws, list(map(set, draws)), ['12', '13', '12'] * 10,
                [], [], 'mb', daily_prim_t2=draws)
        self.assertEqual(result['evaluatedPeriods'], 5)
        self.assertEqual(result["tuningPeriods"], 15)
        self.assertEqual(score.call_count, 20)
        self.assertEqual([len(c.args[0]) for c in score.call_args_list], list(range(10, 30)))

    def test_holdout_does_not_select_weights(self):
        draws = self.draws * 10

        def tune(rows):
            return engine.auto_tune_weights_walkforward(
                rows, list(map(set, rows)), ['12', '13', '12'] * 10,
                [], [], 'mb', daily_prim_t2=rows)

        altered = draws[:-5] + [[f"{n:02d}" for n in range(100)]] * 5
        before, after = tune(draws), tune(altered)
        self.assertEqual(before["bestWeightsPct"], after["bestWeightsPct"])
        self.assertNotEqual(before["totalNhay"], after["totalNhay"])
