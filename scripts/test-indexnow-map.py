import importlib.util
import unittest

spec = importlib.util.spec_from_file_location("indexnow_map", "scripts/indexnow-map.py")
mapping = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mapping)


class MappingTests(unittest.TestCase):
    def setUp(self):
        self.files = {
            "src/lib/sections/registry.ts": 'import Plan from "@/components/sections/Plan";\nimport Other from "@/components/sections/Other";\nconst registry = { plan: Plan, other: Other, };',
            "src/components/sections/Plan.tsx": 'import Helper from "../Helper";',
            "src/components/sections/Other.tsx": "",
            "src/components/Helper.tsx": "",
            "src/components/StructuredData.tsx": "",
            "content/pages/plan.json": '{"sections":[{"type":"plan"}]}',
            "content/pages/pride/test.json": '{"sections":[{"type":"plan"}]}',
            "content/pages/about.json": '{"sections":[{"type":"other"},{"type":"plan","hidden":true}]}',
        }

    def test_shared_transitive_dependency(self):
        self.assertEqual(mapping.affected_urls(["src/components/Helper.tsx"], self.files, self.files),
                         {"https://deanondeck.com/plan/", "https://deanondeck.com/pride/test/"})

    def test_global_and_removed_dependencies(self):
        self.assertEqual(len(mapping.affected_urls(["src/components/StructuredData.tsx"], self.files, self.files)), 3)
        after = dict(self.files)
        after["content/pages/plan.json"] = '{"sections":[]}'
        self.assertIn("https://deanondeck.com/plan/", mapping.affected_urls(
            ["src/components/Helper.tsx"], self.files, after))

    def test_public_privacy_page(self):
        self.assertEqual(mapping.affected_urls(["public/website-privacy.html"], self.files, self.files),
                         {"https://deanondeck.com/website-privacy.html"})

    def test_unrelated_files_do_not_submit(self):
        self.assertEqual(mapping.affected_urls(["scripts/test.py"], self.files, self.files), set())


if __name__ == "__main__":
    unittest.main()
