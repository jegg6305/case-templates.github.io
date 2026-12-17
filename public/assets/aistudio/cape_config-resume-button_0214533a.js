// ALLY ICON BUTTONS
window.ALLY_CFG = {
    'baseUrl': 'https://prod.ally.ac',
    'clientId': 15211,
    'lti13Id': '248020000000000006'
};
$.getScript(ALLY_CFG.baseUrl + '/integration/canvas/ally.js');

// H5P RESIZER
var h5pScript = document.createElement('script');
h5pScript.setAttribute('charset', 'UTF-8');
h5pScript.setAttribute('src', 'https://h5p.org/sites/all/modules/h5p/library/js/h5p-resizer.js');
document.body.appendChild(h5pScript);


// RESUME BUTTON
(function () {
  const courseMatch = window.location.pathname.match(/\/courses\/(\d+)/);
  if (!courseMatch) return;

  const courseId = courseMatch[1];
  let hasRendered = false;

  // Brand Palette
  const COLORS = {
    gold: '#F1B300',
    black: '#191919',
    white: '#FFF',
    silver: '#808080',
    lightBg: '#F9F9F9',
    trackBg: '#E6E6E6'
  };

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderWidget(container) {
    if (hasRendered) return;
    hasRendered = true;

    fetch(`/api/v1/courses/${courseId}/modules?include[]=items&per_page=100`, {
      credentials: 'same-origin',
      headers: {
        'Accept': 'application/json'
      }
    })
      .then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then(modules => {
        let totalRequired = 0;
        let completedRequired = 0;
        let hasCompletionTracking = false;
        let nextItem = null;
        let currentModuleName = '';

        for (const mod of modules) {
          if (!mod.items || !Array.isArray(mod.items)) continue;

          for (const item of mod.items) {
            if (item.completion_requirement) {
              totalRequired++;

              // Canvas returns `completed: true/false` for students, but omits `completed` for teachers/admins
              if (typeof item.completion_requirement.completed === 'boolean') {
                hasCompletionTracking = true;
                if (item.completion_requirement.completed) {
                  completedRequired++;
                } else if (!nextItem && mod.state !== 'locked') {
                  nextItem = item;
                  currentModuleName = mod.name;
                }
              }
            }
          }
        }

        // Case 1: Instructor / Admin view (no student `completed` boolean returned)
        if (!hasCompletionTracking) {
          container.innerHTML = buildBannerHtml({
            badge: 'INSTRUCTOR / ADMIN PREVIEW',
            title: 'Continue Where You Left Off Widget Active',
            subtitle: totalRequired > 0
              ? `Tracking ${totalRequired} required module item${totalRequired === 1 ? '' : 's'} for enrolled students.`
              : 'No module completion requirements detected yet. Add requirements in Modules to activate student tracking.',
            completed: 0,
            total: totalRequired,
            showProgress: totalRequired > 0,
            buttonText: 'View Modules →',
            buttonUrl: `/courses/${courseId}/modules`,
            isPreview: true
          });
          return;
        }

        // Case 2: Student has a next incomplete item
        if (nextItem) {
          container.innerHTML = buildBannerHtml({
            badge: `UP NEXT • ${currentModuleName}`,
            title: nextItem.title,
            subtitle: null,
            completed: completedRequired,
            total: totalRequired,
            showProgress: true,
            buttonText: 'Continue Where You Left Off →',
            buttonUrl: nextItem.html_url,
            isPreview: false
          });
          return;
        }

        // Case 3: Student completed all required items
        if (totalRequired > 0 && completedRequired >= totalRequired) {
          container.innerHTML = buildBannerHtml({
            badge: 'COURSE PROGRESS',
            title: 'All Caught Up!',
            subtitle: 'You have completed every required module item in this course.',
            completed: completedRequired,
            total: totalRequired,
            showProgress: true,
            buttonText: 'Review Modules →',
            buttonUrl: `/courses/${courseId}/modules`,
            isPreview: false
          });
        }
      })
      .catch(err => {
        console.warn('[Canvas Resume Widget] Error:', err);
      });
  }

  function buildBannerHtml({
    badge,
    title,
    subtitle,
    completed,
    total,
    showProgress,
    buttonText,
    buttonUrl,
    isPreview
  }) {
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

    const progressSection = showProgress
      ? `
        <div style="margin-top: 12px; width: 100%;">
          <div style="display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: ${COLORS.silver}; font-weight: 600; margin-bottom: 5px;">
            <span>Course Progress: ${completed} of ${total} required items completed</span>
            <span style="color: ${COLORS.black}; font-weight: 700;">${percent}%</span>
          </div>
          <div style="width: 100%; height: 8px; background-color: ${COLORS.trackBg}; border-radius: 999px; overflow: hidden;">
            <div style="width: ${percent}%; height: 100%; background-color: ${COLORS.gold}; border-radius: 999px; transition: width 0.3s ease;"></div>
          </div>
        </div>
      `
      : '';

    const subtitleHtml = subtitle
      ? `<div style="font-size: 13px; color: ${COLORS.silver}; margin-top: 4px;">${escapeHtml(subtitle)}</div>`
      : '';

    return `
      <div style="
        padding: 18px 22px;
        background-color: ${COLORS.white};
        border: 1px solid ${COLORS.silver};
        border-left: 6px solid ${COLORS.gold};
        border-radius: 6px;
        box-shadow: 0 2px 6px rgba(25, 25, 25, 0.08);
        font-family: inherit;
      ">
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px;">
          <div style="flex: 1 1 260px;">
            <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.7px; color: ${COLORS.silver}; font-weight: 700;">
              ${escapeHtml(badge)}
            </div>
            <div style="font-size: 18px; font-weight: 700; color: ${COLORS.black}; margin-top: 3px; line-height: 1.3;">
              ${escapeHtml(title)}
            </div>
            ${subtitleHtml}
          </div>
          <div>
            <a href="${buttonUrl}" style="
              display: inline-block;
              padding: 10px 18px;
              background-color: ${isPreview ? COLORS.black : COLORS.gold};
              color: ${isPreview ? COLORS.white : COLORS.black};
              font-weight: 700;
              font-size: 14px;
              text-decoration: none;
              border-radius: 4px;
              border: 1px solid ${COLORS.black};
              white-space: nowrap;
            ">
              ${escapeHtml(buttonText)}
            </a>
          </div>
        </div>
        ${progressSection}
      </div>
    `;
  }

  function checkAndInit() {
    const container = document.getElementById('canvas-resume-container');
    if (container) {
      renderWidget(container);
      return true;
    }
    return false;
  }

  // Run immediately if already present, otherwise watch for Canvas dynamic page rendering
  if (!checkAndInit()) {
    const observer = new MutationObserver(() => {
      if (checkAndInit()) {
        observer.disconnect();
      }
    });
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true
    });
  }
})();
