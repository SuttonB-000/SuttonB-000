import unittest
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / 'dist'

PAGES = {
    'index.html': ('Sutton Bonte | Web & Android Developer', 'Sutton Bonte’s developer portfolio:'),
    'projects/money-bags.html': ('Money Bags | Sutton Bonte', 'Money Bags Android budgeting project:'),
    'projects/secure-packager.html': ('Secure Packager | Sutton Bonte', 'Secure Packager browser encryption demo:'),
    'projects/SecretScannerPy/SecretScanner.html': ('Secret Scanner | Sutton Bonte', 'Secret Scanner project write-up:'),
    '404.html': ('Page not found | Sutton Bonte', 'The requested page could not be found.'),
}


class HeadParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title_parts = []
        self.in_title = False
        self.meta = []
        self.assets = []

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if tag == 'title':
            self.in_title = True
        if tag == 'meta':
            self.meta.append(values)
        if tag == 'script' and values.get('src'):
            self.assets.append(values['src'])
        if tag == 'link' and values.get('rel') == 'stylesheet':
            self.assets.append(values.get('href', ''))

    def handle_endtag(self, tag):
        if tag == 'title':
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.title_parts.append(data)


class ReactBuildTests(unittest.TestCase):
    def test_all_existing_routes_and_404_are_emitted_with_metadata(self):
        for relative, (title, description_start) in PAGES.items():
            with self.subTest(page=relative):
                path = DIST / relative
                self.assertTrue(path.is_file(), relative)
                parser = HeadParser()
                parser.feed(path.read_text(encoding='utf-8'))
                self.assertEqual(title, ''.join(parser.title_parts))
                descriptions = [m.get('content', '') for m in parser.meta if m.get('name') == 'description']
                self.assertEqual(1, len(descriptions))
                self.assertTrue(descriptions[0].startswith(description_start), descriptions[0])
                self.assertTrue(any('/SuttonB-000/assets/' in asset for asset in parser.assets))
                for asset in parser.assets:
                    parsed = urlsplit(asset)
                    if parsed.path.startswith('/SuttonB-000/'):
                        local = DIST / parsed.path.removeprefix('/SuttonB-000/')
                        self.assertTrue(local.is_file(), (relative, asset))

    def test_react_bundle_contains_migrated_content_and_fragment_ids(self):
        bundles = list((DIST / 'assets').glob('main-*.js'))
        self.assertEqual(1, len(bundles))
        bundle = bundles[0].read_text(encoding='utf-8')
        for text in ('Money Bags', 'Secure Packager', 'Secret Scanner', 'Featured Projects', 'technical-decisions', 'challenges'):
            with self.subTest(text=text):
                self.assertIn(text, bundle)

    def test_project_images_are_copied_to_the_build(self):
        expected = (
            'assets/github_icon.png',
            'assets/SecurePackageOverview.png',
            'assets/SecurePackageEncrypt.png',
            'assets/projects/money-bags/dashboard.png',
            'assets/projects/money-bags/dashboard-after-spending.png',
            'assets/projects/money-bags/transaction-history.png',
            'assets/projects/money-bags/settings.png',
        )
        for relative in expected:
            with self.subTest(asset=relative):
                self.assertTrue((DIST / relative).is_file(), relative)


if __name__ == '__main__':
    unittest.main()
