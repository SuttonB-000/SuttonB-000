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


    def test_detail_documents_have_required_structure(self):
        for name, relative in DETAILS.items():
            with self.subTest(project=name):
                path = ROOT / relative
                self.assertTrue(path.is_file(), relative)
                doc = Document(path)
                self.assertEqual(1, sum(t == 'h1' for t, _ in doc.starts))
                self.assertEqual(1, sum(t == 'main' for t, _ in doc.starts))
                self.assertTrue({'screenshots', 'technical-decisions', 'challenges'} <= doc.ids)
                self.assertTrue(any(t == 'link' and a.get('href') == '../styles.css'
                                    for t, a in doc.starts))
                self.assertTrue(any(t == 'a' and a.get('href') == '../index.html#projects'
                                    for t, a in doc.starts))
                text = path.read_text(encoding='utf-8')
                self.assertIn(f'<title>{name} | Sutton Bonte</title>', text)
                self.assertIn('name="description"', text)

    def test_homepage_links_to_each_detail_page_once(self):
        doc = Document(ROOT / 'index.html')
        for relative in DETAILS.values():
            self.assertEqual(1, sum(t == 'a' and a.get('href') == relative
                                    for t, a in doc.starts), relative)

    def test_secure_packager_has_captioned_real_screenshots(self):
        doc = Document(ROOT / 'projects/secure-packager.html')
        images = [a for t, a in doc.starts if t == 'img']
        self.assertEqual(
            {'../assets/SecurePackageOverview.png', '../assets/SecurePackageEncrypt.png'},
            {a.get('src') for a in images},
        )
        self.assertEqual(2, sum(t == 'figure' for t, _ in doc.starts))
        self.assertEqual(2, sum(t == 'figcaption' for t, _ in doc.starts))
        for attrs in images:
            self.assertTrue(attrs.get('alt', '').strip())
            self.assertTrue(attrs.get('width', '').isdigit())
            self.assertTrue(attrs.get('height', '').isdigit())

    def test_money_bags_has_captioned_real_screenshots(self):
        doc = Document(ROOT / 'projects/money-bags.html')
        images = [a for t, a in doc.starts if t == 'img']
        expected = {
            '../assets/projects/money-bags/dashboard.png': (295, 602),
            '../assets/projects/money-bags/dashboard-after-spending.png': (295, 501),
            '../assets/projects/money-bags/transaction-history.png': (287, 294),
            '../assets/projects/money-bags/settings.png': (295, 425),
        }
        self.assertEqual(list(expected), [a.get('src') for a in images])
        self.assertEqual(4, sum(t == 'figure' for t, _ in doc.starts))
        self.assertEqual(4, sum(t == 'figcaption' for t, _ in doc.starts))
        for attrs in images:
            self.assertTrue(attrs.get('alt', '').strip())
            self.assertEqual('lazy', attrs.get('loading'))
            self.assertEqual(
                tuple(str(value) for value in expected[attrs['src']]),
                (attrs.get('width'), attrs.get('height')),
            )
        self.assertNotIn('Project screenshots have not been added yet.',
                         doc.path.read_text(encoding='utf-8'))

    def test_all_local_targets_and_fragments_exist(self):
        pages = [ROOT / 'index.html', ROOT / 'projects/_template.html']
        pages.extend(ROOT / p for p in DETAILS.values())
        for page in pages:
            doc = Document(page)
            for tag, attrs in doc.starts:
                key = 'src' if tag == 'img' else 'href'
                value = attrs.get(key)
                if not value:
                    continue
                parsed = urlsplit(value)
                if parsed.scheme or parsed.netloc or value == 'PROJECT_SOURCE':
                    continue
                self.assertFalse(parsed.path.startswith('/'), (page, value))
                target = (page.parent / unquote(parsed.path)).resolve() if parsed.path else page
                self.assertTrue(target.is_relative_to(ROOT), (page, value))
                self.assertTrue(target.is_file(), (page, value))
                if parsed.fragment:
                    self.assertIn(unquote(parsed.fragment), Document(target).ids, (page, value))

if __name__ == '__main__':
    unittest.main()
