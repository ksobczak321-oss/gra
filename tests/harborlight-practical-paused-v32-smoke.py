"""Current default: the restored practical course is available on request.

Loads unmodified app bytes with old saved cursors and pending lesson chests.
Unlike the archival course suites, this test never enables the legacy policy.
Only local in-memory worlds are used; account/API requests and writes fail.
"""
import json
import mimetypes
import os
from pathlib import Path
import subprocess
from urllib.parse import unquote, urlsplit

from playwright.sync_api import expect, sync_playwright

SOURCE = Path(__file__).resolve().parents[1]
ROOT = Path(os.environ.get('HARBORLIGHT_FRONTEND_ROOT', SOURCE)).resolve()
BASE = 'http://127.0.0.1:47523'
NOW = 1795262400000
FIXTURES = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', f'''
import {{createState, normalizeState}} from './harborlight-v1-state.js';
import {{tutorialRows}} from './harborlight-v1-progression.js';
import {{PRACTICAL_TUTORIAL_ENABLED, PRACTICAL_TUTORIAL_BLOCKS_PROGRESS}} from './harborlight-v1-learning-policy.js';
if (PRACTICAL_TUTORIAL_ENABLED !== true || PRACTICAL_TUTORIAL_BLOCKS_PROGRESS !== false) throw Error('Default course must be available and optional');
const now={NOW}, cases=[];
for (const [index, active, paused, claimed, level] of [[7,true,false,true,1],[12,false,true,false,1],[24,true,true,true,1],[8,true,false,true,2]]) {{
  const s=createState(now,{{ruleset:32}});
  s.buildings.townhall.level=level;
  s.islandName='Przystań Zachowanego Kursu';
  s.learning.practical={{reviewIndex:index,reviewActive:active,reviewPaused:paused}};
  const id=tutorialRows(s)[0].id;
  s.tutorial.completed[id]=true;
  s.tutorial.claimed[id]=claimed;
  s.tutorial.chests[id]={{reward:{{coins:17,wood:13}},quotePending:false,claimed,shared:false,skipped:false,seen:false}};
  s.loyalty.lastOfferDay='2026-11-21';
  const canonical=normalizeState(s,now);
  cases.push({{state:canonical,id}});
}}
console.log(JSON.stringify(cases));
'''], cwd=SOURCE))


def asset(route):
    request = route.request
    if request.method != 'GET' or '/api/' in request.url:
        raise AssertionError('Optional-course test attempted an account/game write')
    file = (ROOT / unquote(urlsplit(request.url).path).lstrip('/')).resolve()
    if not file.is_relative_to(ROOT) or not file.is_file():
        return route.fulfill(status=404, body='Missing optional-course fixture asset')
    route.fulfill(path=str(file), content_type=mimetypes.guess_type(file)[0] or 'application/octet-stream')


def preserved(page, fixture):
    actual = page.evaluate('''id => {const s=window.__HARBORLIGHT_DEV_STATE__;return {
      practical:s.learning.practical,chest:s.tutorial.chests[id],
      completed:s.tutorial.completed[id]===true,claimed:s.tutorial.claimed[id]===true,
      settled:s.tutorial.settled,autoOpenDisabled:s.tutorial.autoOpenDisabled,
      rewardDisabled:s.tutorial.rewardDisabled,resources:s.resources
    }}''', fixture['id'])
    before = fixture['state']
    expected = {
        'practical': before['learning']['practical'],
        'chest': before['tutorial']['chests'][fixture['id']],
        'completed': before['tutorial']['completed'].get(fixture['id']) is True,
        'claimed': before['tutorial']['claimed'].get(fixture['id']) is True,
        'resources': before['resources'],
    }
    for key in ('settled', 'autoOpenDisabled', 'rewardDisabled'):
        if key in before['tutorial']:
            expected[key] = before['tutorial'][key]
    assert actual == expected, (actual, expected)


report = []
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get('HARBORLIGHT_CHROMIUM', '/usr/bin/chromium'), headless=True, args=['--no-sandbox'])
    for (width, height, language), fixture in zip([(1440,1000,'pl'),(390,844,'en'),(390,844,'pl'),(390,844,'pl')], FIXTURES):
        context = browser.new_context(viewport={'width':width,'height':height}, reduced_motion='reduce')
        context.route(BASE+'/**', asset)
        page = context.new_page()
        errors, failed, requests = [], [], []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('response', lambda response: failed.append((response.status,response.url)) if response.status >= 400 else None)
        page.on('request', lambda request: requests.append(request.url) if request.method != 'GET' or '/api/' in request.url else None)
        # Keep Date.now stable for exact stock/cursor comparisons while real
        # animation frames and UI/network timers continue to run normally.
        page.clock.set_fixed_time(NOW/1000)
        page.add_init_script('localStorage.setItem("harborlight-language",'+json.dumps(language)+');window.__HARBORLIGHT_DEV_FIXTURE__='+json.dumps(fixture['state']))
        page.goto(BASE+'/harborlight-v1-layered.html?profile=new-player', wait_until='networkidle')
        try:
            page.wait_for_function('document.documentElement.dataset.gameStartup === "ready"', timeout=20000, polling=100)
        except Exception:
            print(json.dumps({'errors':errors,'failed_assets':failed,'startup':page.evaluate('document.documentElement.dataset.gameStartup'),'loading':page.locator('#loading').inner_text() if page.locator('#loading').count() else None},ensure_ascii=False))
            raise
        expect(page.locator('[data-advisor-open]')).to_be_visible()
        expect(page.locator('[data-tutorial-panel], [data-active-tutorial-guide], [data-tutorial-pointer], [data-tutorial-reward], #starter-construction-guide')).to_have_count(0)
        expect(page.locator('#island-dialog[open]')).to_have_count(0)
        preserved(page, fixture)

        if fixture['state']['buildings']['townhall']['level'] == 2:
            story = page.locator('#lighthouse-story-intro')
            expect(story).to_be_visible(timeout=10000)
            assert 'Samouczek ukończony' not in story.inner_text()
            assert 'finished the practical guide' not in story.inner_text()
            story.locator('[data-story-close]').click()
            preserved(page, fixture)

        page.locator('[data-mobile-control="tutorial"]:visible,#hit-tutorial:visible').first.click()
        help_panel = page.locator('[data-help-panel]')
        expect(help_panel).to_be_visible()
        expect(help_panel.locator('[data-help-return-lessons], [data-help-lessons-from-start]')).to_have_count(2)
        expect(help_panel.locator('[data-help-return-tour], [data-help-tour-from-start]')).to_have_count(2)
        assert ('samouczek' if language == 'pl' else '25 lessons') in help_panel.inner_text().lower()
        page.locator('#island-dialog .dialog-close').click()
        preserved(page, fixture)

        page.locator('[data-mobile-control="menu"]:visible,#hit-menu:visible,.mobile-island-menu:visible').first.click()
        page.locator('#island-dialog').get_by_role('button', name='Island rules' if language=='en' else 'Zasady wyspy', exact=True).click()
        dialog = page.locator('#island-dialog')
        expect(dialog.get_by_role('button', name='Continue tutorial' if language == 'en' else 'Wróć do samouczka', exact=True)).to_be_visible()
        page.locator('#island-dialog .dialog-close').click()
        preserved(page, fixture)

        economy = page.evaluate('''() => {const s=__HARBORLIGHT_DEV_STATE__;return JSON.stringify({
          resources:s.resources,completed:s.tutorial.completed,claimed:s.tutorial.claimed,
          chests:s.tutorial.chests,skipped:s.tutorial.skippedLessons,settled:s.tutorial.settled})}''')
        page.locator('[data-mobile-control="tutorial"]:visible,#hit-tutorial:visible').first.click()
        page.locator('[data-help-return-lessons]').click()
        review = page.locator('[data-tutorial-instructions-review]')
        index = fixture['state']['learning']['practical']['reviewIndex']
        expect(review).to_have_attribute('data-tutorial-review-index', str(index))
        assert 'null' not in review.inner_text().split()
        if index < 24:
            review.locator('[data-tutorial-review-next]').click()
            index += 1
            expect(review).to_have_attribute('data-tutorial-review-index', str(index))
        review.locator('[data-tutorial-review-exit]').click()
        expect(review).to_be_hidden()
        assert page.evaluate('''() => {const s=__HARBORLIGHT_DEV_STATE__;return JSON.stringify({
          resources:s.resources,completed:s.tutorial.completed,claimed:s.tutorial.claimed,
          chests:s.tutorial.chests,skipped:s.tutorial.skippedLessons,settled:s.tutorial.settled})}''') == economy
        assert page.evaluate('__HARBORLIGHT_DEV_STATE__.learning.practical.reviewIndex') == index
        expect(page.locator('[data-advisor-open]')).to_be_visible()

        if fixture['state']['learning']['practical']['reviewIndex'] == 7:
            page.locator('[data-mobile-control="tutorial"]:visible,#hit-tutorial:visible').first.click()
            page.locator('[data-help-return-lessons]').click()
            expect(review).to_have_attribute('data-tutorial-review-index', str(index))
            review.locator('[data-tutorial-review-to-practical]').click()
            expect(page.locator('[data-tutorial-panel]')).to_be_visible()
            expect(page.locator('[data-tutorial-instructions-review]')).to_have_count(0)
            assert page.evaluate('__HARBORLIGHT_DEV_STATE__.learning.practical.reviewActive') is False
            assert page.evaluate('__HARBORLIGHT_DEV_STATE__.tutorial.autoOpenDisabled') is False
            assert page.evaluate('id => __HARBORLIGHT_DEV_STATE__.tutorial.claimed[id]', fixture['id']) is True
        assert not requests, requests
        assert not errors, errors
        assert not failed, failed
        report.append({'width':width,'language':language,'saved_review_index':fixture['state']['learning']['practical']['reviewIndex'],'review_resumed_at_saved_cursor':True,'no_reward_from_review':True,'no_auto_popup':True,'course_and_advisor_available':True,'ordinary_missions_unblocked':True,'no_account_requests_or_writes':True})
        context.close()
    browser.close()
print(json.dumps(report,ensure_ascii=False))
print('PASS restored optional practical course: Help/rules access, saved cursors and rewards preserved, explicit practical resume, no automatic popup or campaign block, advisor available.')
