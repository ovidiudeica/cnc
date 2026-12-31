"""Negative controls against real F5 inputs. No writes under docs."""
import os
from pathlib import Path
import unittest
from unittest.mock import patch
import distribution as f5

class DistributionTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.entries, cls.excluded=f5.contract()
        cls.payload=f5.read_source(Path('docs'),cls.entries)

    def test_paths(self):
        for p in ['../docs/a', 'assets/../about.html','assets\\hidden','/docs/index.html']:
            with self.subTest(path=p), self.assertRaises(f5.f9.BoundaryError):
                f5.f9.safe_path(p)
        with self.assertRaises(f5.f9.BoundaryError):
            f5.f9.check_boundary(self.entries,[*self.excluded,'about.html'])

    def test_incomplete_extra_corrupt(self):
        for action in ('remove','extra','corrupt'):
            data=self.payload.copy()
            if action=='remove': del data['index.html']
            elif action=='extra': data['private.txt']=b'private'
            else: data['index.html']+=b'bad'
            with self.subTest(action=action),self.assertRaises(f5.f9.BoundaryError):
                f5.validate_payload(data,self.entries)

    def test_nested_duplicate_before_acceptance(self):
        data=self.payload.copy()
        name='assets/v7-training/tools.json'
        data[name]=b'{"a":{"key":1,"k\\u0065y":2}}'
        pins={**self.entries,name:f5.f9.sha(data[name])}
        with self.assertRaisesRegex(f5.f9.BoundaryError,'Duplicate JSON key'):
            f5.validate_payload(data,pins)

    def test_link_count(self):
        real=Path('docs/index.html').resolve()
        fields=list(real.lstat())
        fields[3]=2
        with patch.object(Path,'lstat',return_value=os.stat_result(fields)):
            with self.assertRaises(f5.f9.BoundaryError):
                f5.f9.read_exact(real.parent,real.name,self.entries['index.html'])

if __name__=='__main__':
    unittest.main(verbosity=2)
