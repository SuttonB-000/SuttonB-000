import json
import unittest
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
DETAILS = {
    'Money Bags': 'projects/money-bags.html',
    'Secure Packager': 'projects/secure-packager.html',
}
NEW_LINKS = set(DETAILS.values())


class Document(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.starts = []
        self.ids = set()
        self.articles = []
        self.article = None
        self.skip_link = False
        self.feed(path.read_text(encoding='utf-8'))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.starts.append((tag, attrs))
        if 'id' in attrs:
            self.ids.add(attrs['id'])
        if tag == 'article':
            self.article = []
        if tag == 'a' and attrs.get('href') in NEW_LINKS:
            self.skip_link = True
        if self.article is not None and not self.skip_link:
            self.article.append(['start', tag, sorted(attrs.items())])

    def handle_endtag(self, tag):
        if self.skip_link:
            if tag == 'a':
                self.skip_link = False
            return
        if self.article is not None:
            self.article.append(['end', tag])
        if tag == 'article' and self.article is not None:
            self.articles.append(self.article)
            self.article = None

    def handle_data(self, data):
        text = ' '.join(data.split())
        if text and self.article is not None and not self.skip_link:
            self.article.append(['text', text])


class ProjectPagesTests(unittest.TestCase):
    def test_existing_homepage_articles_are_preserved(self):
        baseline = json.loads(
            (ROOT / 'tests/homepage-articles.json').read_text(encoding='utf-8')
        )
        # JSON round-trip normalizes attribute tuples to lists.
        current = json.loads(json.dumps(Document(ROOT / 'index.html').articles))
        self.assertEqual(baseline, current)


if __name__ == '__main__':
    unittest.main()
