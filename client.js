window.__ModuleLoader__.load({
  id: 'dsh-official-batch-updater',
  factory(require) {
    const React = require('react')
    const {
      createElement: h,
      useCallback,
      useEffect,
      useLayoutEffect,
      useMemo,
      useRef,
      useState,
      useSyncExternalStore,
    } = React
    const { createPortal } = require('react-dom')

    function loadPrimitives() {
      try {
        return require('@deepseek-ai/dsh-client-ui-primitives/client')
      } catch {
        return require('@deepseek-ai/dsh-client-ui-primitives')
      }
    }

    const primitives = loadPrimitives()
    const {
      Button,
      Checkbox,
      Modal,
      StateDot,
      Tag,
      Tooltip,
      IconDownloadOutlineRegular,
      IconRefreshOutlineRegular,
      IconCheckCircleFillRegular,
      IconWarningOutlineRegular,
    } = primitives

    const SELF_ID = 'dsh-official-batch-updater'
    const OVERLAY_ID = 'official-batch-updater'
    const STYLE_ID = 'dsh-obu-styles'
    const MOUNT_ATTR = 'data-dsh-obu-mount'
    const TOOLBAR_SELECTOR = '[data-plugin-bar]:not([data-measuring]) [data-plugin-toolbar]'

    const CSS = `
.dsh-obu-mount {
  display: inline-flex;
  align-items: center;
  flex: none;
}

.dsh-obu-mount .dsh-obu-btn {
  height: 32px;
  font-size: 13px;
  line-height: 20px;
  padding: 0 12px;
  border-radius: var(--dsw-radius-md);
}

.dsh-obu-mount .dsh-obu-btn[data-has-updates='true'] {
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 42%, transparent);
  color: var(--dsw-alias-state-business-primary);
}

.dsh-obu-mount .dsh-obu-btn[data-has-updates='true']:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 8%, transparent);
}

.dsh-obu-count {
  font-variant-numeric: tabular-nums;
}

@container plugin-page-bar (width < 600px) {
  .dsh-obu-label {
    display: none;
  }

  .dsh-obu-mount .dsh-obu-btn {
    width: 32px;
    min-width: 32px;
    padding-inline: 0;
  }
}

.dsh-obu-modal {
  width: min(560px, 100%);
  max-height: min(820px, 100%);
}

.dsh-obu-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.dsh-obu-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.dsh-obu-controls-left {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.dsh-obu-meta {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
  font-variant-numeric: tabular-nums;
}

.dsh-obu-banner {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-module-platform);
  font-size: 12.5px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-obu-banner[data-tone='info'] {
  color: var(--dsw-alias-state-business-primary);
}

.dsh-obu-banner[data-tone='warn'] {
  color: var(--dsw-alias-state-warn-primary);
}

.dsh-obu-banner[data-tone='error'] {
  color: var(--dsw-alias-state-error-primary);
}

.dsh-obu-list {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
  max-height: 46vh;
  overflow-y: auto;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-module-platform);
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
}

.dsh-obu-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  min-width: 0;
}

.dsh-obu-row:last-child {
  border-bottom: 0;
}

.dsh-obu-row-main {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  flex: 1;
  min-width: 0;
}

.dsh-obu-row-check {
  flex: none;
  padding-top: 1px;
}

.dsh-obu-row-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
  min-width: 0;
}

.dsh-obu-row-title-line {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  min-width: 0;
}

.dsh-obu-row-title {
  font-size: 13px;
  line-height: 19px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
  overflow-wrap: anywhere;
}

.dsh-obu-row-pkg {
  font-family: var(--ds-font-family-code);
  font-size: 11.5px;
  line-height: 16px;
  color: var(--dsw-alias-label-tertiary);
  overflow-wrap: anywhere;
}

.dsh-obu-row-detail {
  font-size: 12px;
  line-height: 17px;
  color: var(--dsw-alias-label-secondary);
  overflow-wrap: anywhere;
}

.dsh-obu-row-detail[data-tone='error'] {
  color: var(--dsw-alias-state-error-primary);
}

.dsh-obu-row-detail[data-tone='warn'] {
  color: var(--dsw-alias-state-warn-primary);
}

.dsh-obu-row-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
  flex: none;
  max-width: 48%;
}

.dsh-obu-ver {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--ds-font-family-code);
  font-size: 12px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
}

.dsh-obu-ver-old {
  color: var(--dsw-alias-label-tertiary);
}

.dsh-obu-ver-new {
  color: var(--dsw-alias-state-business-primary);
  font-weight: 500;
}

.dsh-obu-select {
  height: 24px;
  max-width: 150px;
  padding: 0 6px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code);
  font-size: 12px;
  line-height: 18px;
}

.dsh-obu-status-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
}

.dsh-obu-status-pill[data-tone='success'] {
  color: var(--dsw-alias-state-success-primary);
}

.dsh-obu-status-pill[data-tone='warn'] {
  color: var(--dsw-alias-state-warn-primary);
}

.dsh-obu-status-pill[data-tone='error'] {
  color: var(--dsw-alias-state-error-primary);
}

.dsh-obu-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 28px 16px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-module-platform);
  text-align: center;
}

.dsh-obu-empty-title {
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
}

.dsh-obu-empty-desc {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-obu-footnotes {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-obu-footer-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
}

.dsh-obu-footer-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
}
`

    const COPY = {
      zh: {
        toolbarBtn: '一键更新',
        toolbarBtnCount: '一键更新 ({count})',
        toolbarTooltip: '勾选并一键批量更新可升级插件',
        toolbarUpdating: '更新中 ({done}/{total})',
        modalTitle: '一键批量更新插件',
        modalDesc: '复用官方检测到的可用新版本，按顺序通过官方插件管理器逐个更新。',
        modalDescRunning: '正在通过官方插件管理器按顺序更新所选插件，请勿关闭 DSH。',
        modalDescDone: '批量更新已结束，请核对每个插件的处理结果。',
        selectAll: '全选',
        selectedMeta: '已选 {selected} / {total} 个可更新',
        recheck: '重新检查',
        checkingProgress: '正在检查更新 ({current}/{total})…',
        checkingGeneric: '正在检查插件更新…',
        disabledTag: '已停用',
        busyTag: '操作中',
        noUpdatesTitle: '所有插件均为最新版本',
        noUpdatesDesc: '当前没有发现可直接更新的 npm 插件版本。',
        incompatibleNote: '另有 {count} 个插件的新版本与当前 DSH 版本不兼容，已自动排除。',
        failedCheckNote: '有 {count} 个插件检查更新失败，可在对应插件详情页重试。',
        otherBusyNote: '当前有其他插件安装或更新任务正在执行，请等待其完成后再开始。',
        remoteUnavailable: '插件管理服务当前不可用，无法执行更新。',
        startUpdate: '开始更新 ({count})',
        stopRemaining: '停止剩余',
        stopping: '正在等待当前完成…',
        backToSelect: '返回选择',
        done: '完成',
        cancel: '取消',
        close: '关闭',
        runningProgress: '正在更新 ({done}/{total})',
        stepChecking: '正在检查目标版本…',
        stepRemoving: '正在停止并移除旧版本…',
        stepInstalling: '正在安装新版本…',
        stepRestoring: '正在恢复旧版本…',
        statusPending: '等待中',
        statusRunning: '更新中',
        statusDone: '已更新',
        statusRestart: '需重启生效',
        statusFailed: '失败',
        statusSkipped: '已跳过',
        approveBuildsRetry: '允许构建脚本并重试',
        retrying: '重试中…',
        detailApplied: '已更新到 {to}，新版本已开始运行。',
        detailRestart: '已安装 {to}，请重启 DSH 后生效。',
        detailKept: '未能更新到 {to}，已保留原版本 {from}。{reason}',
        detailRestored: '{to} 安装失败，已自动恢复原版本 {from}。{reason}',
        detailBroken: '{to} 安装失败且恢复 {from} 失败，请在插件列表重新安装。{reason}',
        detailLost: '连接中断或结果未知：{reason}',
        detailStopped: '用户已停止后续更新。',
        detailBuildBlocked: '存在待审批的 pnpm 构建脚本：{names}',
        summaryText: '共 {total} 项：成功 {ok}，需重启 {restart}，失败 {failed}，跳过 {skipped}',
        selectVersionAria: '选择 {name} 的目标版本',
      },
      en: {
        toolbarBtn: 'Update all',
        toolbarBtnCount: 'Update all ({count})',
        toolbarTooltip: 'Select and batch update upgradable plugins',
        toolbarUpdating: 'Updating ({done}/{total})',
        modalTitle: 'Batch Update Plugins',
        modalDesc: 'Uses the official version check results and updates selected plugins sequentially via the official plugin manager.',
        modalDescRunning: 'Updating selected plugins sequentially through the official plugin manager. Keep DSH open.',
        modalDescDone: 'Batch update finished. Review the result for each plugin below.',
        selectAll: 'Select all',
        selectedMeta: '{selected} / {total} selected',
        recheck: 'Recheck',
        checkingProgress: 'Checking for updates ({current}/{total})…',
        checkingGeneric: 'Checking plugin updates…',
        disabledTag: 'Disabled',
        busyTag: 'Busy',
        noUpdatesTitle: 'All plugins are up to date',
        noUpdatesDesc: 'No compatible npm registry updates were found.',
        incompatibleNote: '{count} plugin(s) have newer versions incompatible with this DSH release and were excluded.',
        failedCheckNote: '{count} plugin(s) failed update checks; retry from their detail pages.',
        otherBusyNote: 'Another plugin installation or update is currently running. Wait for it to finish.',
        remoteUnavailable: 'Plugin manager service is currently unavailable.',
        startUpdate: 'Update selected ({count})',
        stopRemaining: 'Stop remaining',
        stopping: 'Stopping after current…',
        backToSelect: 'Back to selection',
        done: 'Done',
        cancel: 'Cancel',
        close: 'Close',
        runningProgress: 'Updating ({done}/{total})',
        stepChecking: 'Checking target version…',
        stepRemoving: 'Stopping and removing previous version…',
        stepInstalling: 'Installing new version…',
        stepRestoring: 'Restoring previous version…',
        statusPending: 'Queued',
        statusRunning: 'Updating',
        statusDone: 'Updated',
        statusRestart: 'Restart required',
        statusFailed: 'Failed',
        statusSkipped: 'Skipped',
        approveBuildsRetry: 'Allow build scripts & retry',
        retrying: 'Retrying…',
        detailApplied: 'Updated to {to} and running.',
        detailRestart: 'Installed {to}; restart DSH to take effect.',
        detailKept: 'Could not update to {to}; kept {from}. {reason}',
        detailRestored: 'Failed to install {to}; restored {from}. {reason}',
        detailBroken: 'Failed to install {to} and restore {from}; reinstall manually. {reason}',
        detailLost: 'Connection interrupted or unknown result: {reason}',
        detailStopped: 'Skipped because remaining updates were stopped.',
        detailBuildBlocked: 'Pending pnpm build scripts: {names}',
        summaryText: '{total} total: {ok} updated, {restart} restart needed, {failed} failed, {skipped} skipped',
        selectVersionAria: 'Select target version for {name}',
      },
    }

    function fmt(template, params) {
      if (!params) return template
      return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (_m, key) =>
        params[key] === undefined ? '' : String(params[key]),
      )
    }

    function makeRequestId() {
      if (typeof globalThis.crypto?.randomUUID === 'function') {
        return globalThis.crypto.randomUUID()
      }
      return `obu-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
    }

    function FallbackDownloadIcon() {
      return h(
        'svg',
        {
          width: 13,
          height: 13,
          viewBox: '0 0 16 16',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': true,
        },
        h('path', { d: 'M8 2.5v7.5' }),
        h('path', { d: 'm5 7.2 3 3 3-3' }),
        h('path', { d: 'M3 13h10' }),
      )
    }

    function FallbackRefreshIcon() {
      return h(
        'svg',
        {
          width: 13,
          height: 13,
          viewBox: '0 0 16 16',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': true,
        },
        h('path', { d: 'M13.5 8a5.5 5.5 0 1 1-1.4-3.65' }),
        h('path', { d: 'M13.5 2.5v2.7h-2.7' }),
      )
    }

    function renderDownloadIcon() {
      return IconDownloadOutlineRegular
        ? h(IconDownloadOutlineRegular, { size: 13, 'aria-hidden': true })
        : h(FallbackDownloadIcon)
    }

    function renderRefreshIcon() {
      return IconRefreshOutlineRegular
        ? h(IconRefreshOutlineRegular, { size: 13, 'aria-hidden': true })
        : h(FallbackRefreshIcon)
    }

    function failedChange(change) {
      return !change || change.application === 'failed' || change.application === 'cancelled'
    }

    function errorReasonOf(change) {
      if (!change?.error) return ''
      if (change.error.diagnostic) return change.error.diagnostic
      return change.error.code || ''
    }

    function classifyOutcome(answer, fromVersion, toVersion, t) {
      if (!answer?.ok) {
        return {
          status: 'failed',
          detail: fmt(t.detailLost, { reason: answer?.error?.message || 'unknown' }),
          pendingBuilds: [],
        }
      }

      const res = answer.value
      const primary = res?.result
      if (!failedChange(primary)) {
        if (primary.application === 'restart-required') {
          return {
            status: 'restart',
            detail: fmt(t.detailRestart, { to: toVersion }),
            pendingBuilds: [],
          }
        }
        return {
          status: 'done',
          detail: fmt(t.detailApplied, { to: toVersion }),
          pendingBuilds: [],
        }
      }

      const pendingBuilds =
        res.step === 'install'
        && !(res.restore !== undefined && failedChange(res.restore))
        && Array.isArray(primary?.pendingBuilds)
          ? primary.pendingBuilds
          : []

      const rawReason = pendingBuilds.length > 0
        ? fmt(t.detailBuildBlocked, { names: pendingBuilds.join(', ') })
        : errorReasonOf(primary)

      if (res.step === 'check' || res.step === 'remove' || res.restore === undefined) {
        return {
          status: 'failed',
          detail: fmt(t.detailKept, { from: fromVersion, to: toVersion, reason: rawReason }).trim(),
          pendingBuilds,
        }
      }

      if (failedChange(res.restore)) {
        return {
          status: 'failed',
          detail: fmt(t.detailBroken, { from: fromVersion, to: toVersion, reason: rawReason }).trim(),
          pendingBuilds,
        }
      }

      return {
        status: 'failed',
        detail: fmt(t.detailRestored, { from: fromVersion, to: toVersion, reason: rawReason }).trim(),
        pendingBuilds,
      }
    }

    function deriveUpdatableState(state, resolveText) {
      const packages = Array.isArray(state?.packages) ? state.packages : []
      const versions = state?.versions || {}
      const busySet = new Set(Array.isArray(state?.busy) ? state.busy : [])

      const updatable = []
      let uncheckedCount = 0
      let incompatibleCount = 0
      let failedCheckCount = 0

      for (const pkg of packages) {
        if (!pkg || pkg.official || !pkg.installed || !pkg.removable) continue
        if (pkg.update !== 'registry' || pkg.name === SELF_ID) continue

        const check = versions[pkg.name]
        if (!check || check.phase === 'checking') {
          uncheckedCount += 1
          continue
        }
        if (check.phase !== 'done' || !check.list) continue

        if (check.list.status === 'refused') {
          failedCheckCount += 1
          continue
        }
        if (check.list.status !== 'listed') continue

        const listedVersions = Array.isArray(check.list.versions) ? check.list.versions : []
        const installable = listedVersions.filter(
          v => v && v.bundle && v.incompatible === undefined && v.deprecated === undefined && !v.prerelease,
        )

        if (installable.length === 0) {
          if (listedVersions.some(v => v && v.incompatible !== undefined)) {
            incompatibleCount += 1
          }
          continue
        }

        const latest = installable[0]
        const rawTitle = pkg.meta?.title
        const resolvedTitle = rawTitle && typeof resolveText === 'function' ? resolveText(rawTitle) : ''
        updatable.push({
          name: pkg.name,
          title: resolvedTitle || pkg.name,
          currentVersion: check.list.installed || pkg.version || '',
          targetVersion: latest.version,
          versions: installable.map(v => v.version),
          registry: check.list.registry ?? null,
          enabled: pkg.enabled !== false,
          busy: busySet.has(pkg.name),
        })
      }

      return {
        updatable,
        uncheckedCount,
        incompatibleCount,
        failedCheckCount,
      }
    }

    function useToolbarMount(active) {
      const [mountEl, setMountEl] = useState(null)
      const mountRef = useRef(null)

      useLayoutEffect(() => {
        if (!active) {
          if (mountRef.current && mountRef.current.isConnected) {
            mountRef.current.remove()
          }
          setMountEl(null)
          return
        }

        let frameId
        let disposed = false

        function ensureMountElement() {
          if (mountRef.current) return mountRef.current
          const el = document.createElement('span')
          el.setAttribute(MOUNT_ATTR, '1')
          el.className = 'dsh-obu-mount'
          mountRef.current = el
          return el
        }

        function syncTarget() {
          frameId = undefined
          if (disposed) return

          const toolbar = document.querySelector(TOOLBAR_SELECTOR)
          if (!toolbar) {
            if (mountRef.current && mountRef.current.isConnected) {
              mountRef.current.remove()
            }
            setMountEl(prev => (prev === null ? prev : null))
            return
          }

          const refreshBtn =
            toolbar.querySelector('button[aria-busy]')
            || toolbar.querySelector('button[aria-label="刷新"], button[aria-label="Refresh"]')
            || toolbar.querySelector('button')

          const el = ensureMountElement()
          if (refreshBtn) {
            if (!(el.parentNode === toolbar && el.previousElementSibling === refreshBtn)) {
              refreshBtn.insertAdjacentElement('afterend', el)
            }
          } else if (el.parentNode !== toolbar) {
            toolbar.append(el)
          }

          setMountEl(prev => (prev === el ? prev : el))
        }

        function scheduleSync() {
          if (frameId === undefined) {
            frameId = requestAnimationFrame(syncTarget)
          }
        }

        const isIgnoredNode = (node) => {
          if (!node || !(node instanceof Element)) return false
          if (mountRef.current && (node === mountRef.current || mountRef.current.contains(node))) return true
          return Boolean(node.closest('[data-measuring]'))
        }

        const observer = new MutationObserver((records) => {
          const relevant = records.some((record) => {
            if (isIgnoredNode(record.target)) return false
            if (mountRef.current && !mountRef.current.isConnected) return true
            return true
          })
          if (relevant) scheduleSync()
        })

        syncTarget()
        observer.observe(document.body, { childList: true, subtree: true })

        return () => {
          disposed = true
          observer.disconnect()
          if (frameId !== undefined) cancelAnimationFrame(frameId)
          if (mountRef.current && mountRef.current.isConnected) {
            mountRef.current.remove()
          }
          setMountEl(null)
        }
      }, [active])

      return mountEl
    }

    function stepText(step, t) {
      switch (step) {
        case 'checking':
          return t.stepChecking
        case 'removing':
          return t.stepRemoving
        case 'installing':
          return t.stepInstalling
        case 'restoring':
          return t.stepRestoring
        default:
          return t.statusRunning
      }
    }

    function statusBadge(item, t) {
      switch (item.status) {
        case 'running':
          return h(
            'span',
            { className: 'dsh-obu-status-pill' },
            h(StateDot, { state: 'ongoing', size: 12 }),
            t.statusRunning,
          )
        case 'done':
          return h(
            'span',
            { className: 'dsh-obu-status-pill', 'data-tone': 'success' },
            IconCheckCircleFillRegular ? h(IconCheckCircleFillRegular, { size: 13, 'aria-hidden': true }) : h(StateDot, { state: 'done', size: 10 }),
            t.statusDone,
          )
        case 'restart':
          return h(
            'span',
            { className: 'dsh-obu-status-pill', 'data-tone': 'warn' },
            IconWarningOutlineRegular ? h(IconWarningOutlineRegular, { size: 13, 'aria-hidden': true }) : h(StateDot, { state: 'warning', size: 10 }),
            t.statusRestart,
          )
        case 'failed':
          return h(
            'span',
            { className: 'dsh-obu-status-pill', 'data-tone': 'error' },
            h(StateDot, { state: 'error', size: 10 }),
            t.statusFailed,
          )
        case 'skipped':
          return h(
            'span',
            { className: 'dsh-obu-status-pill' },
            h(StateDot, { state: 'idle', size: 10 }),
            t.statusSkipped,
          )
        default:
          return h(
            'span',
            { className: 'dsh-obu-status-pill' },
            h(StateDot, { state: 'idle', size: 10 }),
            t.statusPending,
          )
      }
    }

    function BatchUpdaterApp({ ctx, face, active }) {
      const state = useSyncExternalStore(
        face.hooks.pluginManager.subscribe,
        face.hooks.pluginManager.getSnapshot,
      )
      const subscribeLocale = useCallback(fn => ctx.locale.subscribe(fn), [ctx])
      const getLocale = useCallback(() => ctx.locale.getSnapshot().active, [ctx])
      const activeLocale = useSyncExternalStore(subscribeLocale, getLocale)
      const isZh = String(activeLocale || '').toLowerCase().startsWith('zh')
      const t = isZh ? COPY.zh : COPY.en

      const mountEl = useToolbarMount(active)
      const [modalOpen, setModalOpen] = useState(false)
      const [uncheckedMap, setUncheckedMap] = useState({})
      const [versionOverrides, setVersionOverrides] = useState({})
      const [run, setRun] = useState(null)
      const [stopping, setStopping] = useState(false)
      const [retryingName, setRetryingName] = useState(null)
      const [actionError, setActionError] = useState('')

      const activeRequestIdRef = useRef(null)
      const stopRequestedRef = useRef(false)
      const disposedRef = useRef(false)

      useEffect(() => {
        disposedRef.current = false
        return () => {
          disposedRef.current = true
        }
      }, [])

      const {
        updatable,
        uncheckedCount,
        incompatibleCount,
        failedCheckCount,
      } = useMemo(
        () => deriveUpdatableState(state, face.resolveText),
        [state, face.resolveText],
      )

      useEffect(() => {
        const remote = ctx.get('remote')
        if (!remote || typeof remote.$on !== 'function') return
        return remote.$on('plugin-manager/update-state', (progress) => {
          const reqId = activeRequestIdRef.current
          if (!reqId || progress?.requestId !== reqId) return
          setRun((prev) => {
            if (!prev || prev.phase !== 'running') return prev
            return {
              ...prev,
              items: prev.items.map(item =>
                item.requestId === reqId ? { ...item, step: progress.step } : item,
              ),
            }
          })
        })
      }, [ctx])

      const isBatchRunning = run?.phase === 'running'
      const isRefreshing = state.refreshStatus === 'refreshing'
      const isLoaded = state.status === 'ready' || state.status === 'error'
      const otherHostBusy =
        state.update?.phase === 'running'
        || (Array.isArray(state.busy) && state.busy.length > 0)
        || state.install?.phase === 'starting'
        || state.install?.phase === 'running'
        || state.install?.phase === 'applying'

      const selectedItems = useMemo(
        () =>
          updatable
            .filter(item => !uncheckedMap[item.name])
            .map((item) => {
              const chosen = versionOverrides[item.name]
              const to = chosen && item.versions.includes(chosen) ? chosen : item.targetVersion
              return { ...item, chosenVersion: to }
            }),
        [updatable, uncheckedMap, versionOverrides],
      )

      const allSelected = updatable.length > 0 && selectedItems.length === updatable.length
      const partlySelected = selectedItems.length > 0 && selectedItems.length < updatable.length

      const toggleOne = useCallback((name, checked) => {
        setUncheckedMap((prev) => {
          if (checked) {
            if (!prev[name]) return prev
            const next = { ...prev }
            delete next[name]
            return next
          }
          return { ...prev, [name]: true }
        })
      }, [])

      const toggleAll = useCallback((checked) => {
        if (checked) {
          setUncheckedMap({})
          return
        }
        const next = {}
        for (const item of updatable) next[item.name] = true
        setUncheckedMap(next)
      }, [updatable])

      const changeVersion = useCallback((name, version) => {
        setVersionOverrides(prev => ({ ...prev, [name]: version }))
      }, [])

      const handleOpenModal = useCallback(() => {
        setActionError('')
        if (!isBatchRunning) {
          setRun(null)
          setStopping(false)
          if (uncheckedCount > 0 && !isRefreshing && typeof face.refresh === 'function') {
            face.refresh()
          }
        }
        setModalOpen(true)
      }, [isBatchRunning, uncheckedCount, isRefreshing, face])

      const handleCloseModal = useCallback(() => {
        setModalOpen(false)
        if (!isBatchRunning) {
          setRun(null)
          setStopping(false)
          setActionError('')
        }
      }, [isBatchRunning])

      const startBatch = useCallback(async () => {
        if (isBatchRunning || isRefreshing || otherHostBusy || selectedItems.length === 0) return

        const pm = ctx.get('remote.pluginManager')
        if (!pm || typeof pm.updateBundle !== 'function') {
          setActionError(t.remoteUnavailable)
          return
        }

        setActionError('')
        stopRequestedRef.current = false
        setStopping(false)

        const queue = selectedItems.map(item => ({
          name: item.name,
          title: item.title,
          from: item.currentVersion,
          to: item.chosenVersion,
          registry: item.registry,
          status: 'pending',
          step: null,
          detail: '',
          pendingBuilds: [],
          requestId: null,
        }))

        setRun({ phase: 'running', items: queue })

        const touchedNames = []
        for (let i = 0; i < queue.length; i += 1) {
          if (disposedRef.current) break

          if (stopRequestedRef.current) {
            setRun((prev) => {
              if (!prev) return prev
              return {
                ...prev,
                items: prev.items.map((row, idx) =>
                  idx >= i && row.status === 'pending'
                    ? { ...row, status: 'skipped', detail: t.detailStopped }
                    : row,
                ),
              }
            })
            break
          }

          const item = queue[i]
          const requestId = makeRequestId()
          activeRequestIdRef.current = requestId

          setRun((prev) => {
            if (!prev) return prev
            return {
              ...prev,
              items: prev.items.map((row, idx) =>
                idx === i ? { ...row, status: 'running', step: 'checking', requestId } : row,
              ),
            }
          })

          let answer
          try {
            answer = await pm.updateBundle(item.name, item.to, {
              registry: item.registry,
              requestId,
            })
          } catch (error) {
            answer = {
              ok: false,
              error: { message: error instanceof Error ? error.message : String(error) },
            }
          } finally {
            if (activeRequestIdRef.current === requestId) {
              activeRequestIdRef.current = null
            }
          }

          if (disposedRef.current) break

          const outcome = classifyOutcome(answer, item.from, item.to, t)
          if (outcome.status === 'done' || outcome.status === 'restart') {
            touchedNames.push(item.name)
          }

          setRun((prev) => {
            if (!prev) return prev
            return {
              ...prev,
              items: prev.items.map((row, idx) =>
                idx === i
                  ? {
                      ...row,
                      status: outcome.status,
                      step: null,
                      detail: outcome.detail,
                      pendingBuilds: outcome.pendingBuilds,
                    }
                  : row,
              ),
            }
          })
        }

        if (disposedRef.current) return

        activeRequestIdRef.current = null
        setStopping(false)
        setRun(prev => (prev ? { ...prev, phase: 'done' } : prev))

        for (const name of touchedNames) {
          if (typeof face.checkVersions === 'function') {
            face.checkVersions(name)
          }
        }
      }, [ctx, face, isBatchRunning, isRefreshing, otherHostBusy, selectedItems, t])

      const retryWithBuilds = useCallback(async (targetName) => {
        if (isBatchRunning || retryingName !== null || !run) return
        const row = run.items.find(item => item.name === targetName)
        if (!row || !row.pendingBuilds?.length) return

        const pm = ctx.get('remote.pluginManager')
        if (!pm || typeof pm.updateBundle !== 'function') {
          setActionError(t.remoteUnavailable)
          return
        }

        const requestId = makeRequestId()
        activeRequestIdRef.current = requestId
        setRetryingName(targetName)

        setRun((prev) => {
          if (!prev) return prev
          return {
            ...prev,
            items: prev.items.map(item =>
              item.name === targetName
                ? { ...item, status: 'running', step: 'installing', requestId, detail: '' }
                : item,
            ),
          }
        })

        let answer
        try {
          answer = await pm.updateBundle(row.name, row.to, {
            registry: row.registry,
            requestId,
            approvedBuilds: [...row.pendingBuilds],
          })
        } catch (error) {
          answer = {
            ok: false,
            error: { message: error instanceof Error ? error.message : String(error) },
          }
        } finally {
          if (activeRequestIdRef.current === requestId) {
            activeRequestIdRef.current = null
          }
          setRetryingName(null)
        }

        if (disposedRef.current) return

        const outcome = classifyOutcome(answer, row.from, row.to, t)
        setRun((prev) => {
          if (!prev) return prev
          return {
            ...prev,
            items: prev.items.map(item =>
              item.name === targetName
                ? {
                    ...item,
                    status: outcome.status,
                    step: null,
                    detail: outcome.detail,
                    pendingBuilds: outcome.pendingBuilds,
                  }
                : item,
            ),
          }
        })

        if ((outcome.status === 'done' || outcome.status === 'restart') && typeof face.checkVersions === 'function') {
          face.checkVersions(row.name)
        }
      }, [ctx, face, isBatchRunning, retryingName, run, t])

      const runSettledCount = run
        ? run.items.filter(item => item.status !== 'pending' && item.status !== 'running').length
        : 0

      const buttonText = isBatchRunning
        ? fmt(t.toolbarUpdating, { done: runSettledCount, total: run.items.length })
        : updatable.length > 0
          ? fmt(t.toolbarBtnCount, { count: updatable.length })
          : t.toolbarBtn

      const toolbarButton = mountEl
        ? createPortal(
            h(
              Tooltip,
              {
                label: isBatchRunning ? buttonText : t.toolbarTooltip,
                delayMs: 500,
                focusDelayMs: 500,
                side: 'bottom',
                portal: true,
                disabled: !isLoaded,
              },
              h(
                Button,
                {
                  variant: 'outline',
                  size: 'sm',
                  className: 'dsh-obu-btn',
                  'data-has-updates': String(updatable.length > 0 && !isBatchRunning),
                  'aria-label': buttonText,
                  disabled: !isLoaded,
                  onClick: handleOpenModal,
                  icon: isBatchRunning
                    ? h(StateDot, { state: 'ongoing', size: 13 })
                    : renderDownloadIcon(),
                },
                h('span', { className: 'dsh-obu-label dsh-obu-count' }, buttonText),
              ),
            ),
            mountEl,
          )
        : null

      const renderSelectionBody = () => {
        const refreshProgress = state.refreshProgress
        const checkingText = refreshProgress?.phase === 'checking'
          ? fmt(t.checkingProgress, { current: refreshProgress.current, total: refreshProgress.total })
          : t.checkingGeneric

        return h(
          'div',
          { className: 'dsh-obu-body' },
          isRefreshing
            ? h(
                'div',
                { className: 'dsh-obu-banner', 'data-tone': 'info' },
                h(StateDot, { state: 'ongoing', size: 13 }),
                h('span', null, checkingText),
              )
            : null,
          otherHostBusy
            ? h(
                'div',
                { className: 'dsh-obu-banner', 'data-tone': 'warn' },
                h('span', null, t.otherBusyNote),
              )
            : null,
          actionError
            ? h(
                'div',
                { className: 'dsh-obu-banner', 'data-tone': 'error' },
                h('span', null, actionError),
              )
            : null,
          h(
            'div',
            { className: 'dsh-obu-controls' },
            h(
              'div',
              { className: 'dsh-obu-controls-left' },
              h(Checkbox, {
                checked: allSelected,
                indeterminate: partlySelected,
                disabled: updatable.length === 0,
                onChange: toggleAll,
                label: t.selectAll,
              }),
              h(
                'span',
                { className: 'dsh-obu-meta' },
                fmt(t.selectedMeta, { selected: selectedItems.length, total: updatable.length }),
              ),
            ),
            h(
              Button,
              {
                variant: 'ghost',
                size: 'sm',
                disabled: isRefreshing,
                onClick: () => face.refresh?.(),
                icon: isRefreshing ? h(StateDot, { state: 'ongoing', size: 12 }) : renderRefreshIcon(),
              },
              t.recheck,
            ),
          ),
          updatable.length > 0
            ? h(
                'ul',
                { className: 'dsh-obu-list' },
                updatable.map((item) => {
                  const checked = !uncheckedMap[item.name]
                  const chosen = versionOverrides[item.name]
                  const target = chosen && item.versions.includes(chosen) ? chosen : item.targetVersion
                  return h(
                    'li',
                    { key: item.name, className: 'dsh-obu-row' },
                    h(
                      'div',
                      { className: 'dsh-obu-row-main' },
                      h(
                        'div',
                        { className: 'dsh-obu-row-check' },
                        h(Checkbox, {
                          checked,
                          onChange: next => toggleOne(item.name, next),
                          label: '',
                          title: item.title,
                        }),
                      ),
                      h(
                        'div',
                        { className: 'dsh-obu-row-info' },
                        h(
                          'div',
                          { className: 'dsh-obu-row-title-line' },
                          h('span', { className: 'dsh-obu-row-title' }, item.title),
                          !item.enabled ? h(Tag, { tone: 'neutral' }, t.disabledTag) : null,
                          item.busy ? h(Tag, { tone: 'warning' }, t.busyTag) : null,
                        ),
                        item.title !== item.name
                          ? h('span', { className: 'dsh-obu-row-pkg' }, item.name)
                          : null,
                      ),
                    ),
                    h(
                      'div',
                      { className: 'dsh-obu-row-right' },
                      h(
                        'div',
                        { className: 'dsh-obu-ver' },
                        h('span', { className: 'dsh-obu-ver-old' }, item.currentVersion || '—'),
                        h('span', null, '→'),
                        item.versions.length > 1
                          ? h(
                              'select',
                              {
                                className: 'dsh-obu-select',
                                'aria-label': fmt(t.selectVersionAria, { name: item.title }),
                                value: target,
                                onChange: e => changeVersion(item.name, e.target.value),
                              },
                              item.versions.map(ver => h('option', { key: ver, value: ver }, ver)),
                            )
                          : h('span', { className: 'dsh-obu-ver-new' }, target),
                      ),
                    ),
                  )
                }),
              )
            : !isRefreshing
              ? h(
                  'div',
                  { className: 'dsh-obu-empty' },
                  h('span', { className: 'dsh-obu-empty-title' }, t.noUpdatesTitle),
                  h('span', { className: 'dsh-obu-empty-desc' }, t.noUpdatesDesc),
                )
              : null,
          (incompatibleCount > 0 || failedCheckCount > 0)
            ? h(
                'div',
                { className: 'dsh-obu-footnotes' },
                incompatibleCount > 0
                  ? h('span', null, fmt(t.incompatibleNote, { count: incompatibleCount }))
                  : null,
                failedCheckCount > 0
                  ? h('span', null, fmt(t.failedCheckNote, { count: failedCheckCount }))
                  : null,
              )
            : null,
        )
      }

      const renderRunBody = () => {
        const items = run.items
        const okCount = items.filter(i => i.status === 'done').length
        const restartCount = items.filter(i => i.status === 'restart').length
        const failedCount = items.filter(i => i.status === 'failed').length
        const skippedCount = items.filter(i => i.status === 'skipped').length

        return h(
          'div',
          { className: 'dsh-obu-body' },
          run.phase === 'running'
            ? h(
                'div',
                { className: 'dsh-obu-banner', 'data-tone': 'info' },
                h(StateDot, { state: 'ongoing', size: 13 }),
                h('span', null, fmt(t.runningProgress, { done: runSettledCount, total: items.length })),
              )
            : h(
                'div',
                {
                  className: 'dsh-obu-banner',
                  'data-tone': failedCount > 0 ? 'warn' : 'info',
                },
                h(
                  'span',
                  null,
                  fmt(t.summaryText, {
                    total: items.length,
                    ok: okCount,
                    restart: restartCount,
                    failed: failedCount,
                    skipped: skippedCount,
                  }),
                ),
              ),
          h(
            'ul',
            { className: 'dsh-obu-list' },
            items.map(item =>
              h(
                'li',
                { key: item.name, className: 'dsh-obu-row' },
                h(
                  'div',
                  { className: 'dsh-obu-row-info' },
                  h(
                    'div',
                    { className: 'dsh-obu-row-title-line' },
                    h('span', { className: 'dsh-obu-row-title' }, item.title),
                    h(
                      'span',
                      { className: 'dsh-obu-ver' },
                      h('span', { className: 'dsh-obu-ver-old' }, item.from || '—'),
                      h('span', null, '→'),
                      h('span', { className: 'dsh-obu-ver-new' }, item.to),
                    ),
                  ),
                  item.status === 'running'
                    ? h('span', { className: 'dsh-obu-row-detail' }, stepText(item.step, t))
                    : item.detail
                      ? h(
                          'span',
                          {
                            className: 'dsh-obu-row-detail',
                            'data-tone':
                              item.status === 'failed'
                                ? 'error'
                                : item.status === 'restart'
                                  ? 'warn'
                                  : undefined,
                          },
                          item.detail,
                        )
                      : null,
                ),
                h(
                  'div',
                  { className: 'dsh-obu-row-right' },
                  statusBadge(item, t),
                  item.status === 'failed' && item.pendingBuilds?.length > 0 && run.phase === 'done'
                    ? h(
                        Button,
                        {
                          variant: 'outline',
                          size: 'sm',
                          disabled: retryingName !== null,
                          onClick: () => retryWithBuilds(item.name),
                        },
                        retryingName === item.name ? t.retrying : t.approveBuildsRetry,
                      )
                    : null,
                ),
              ),
            ),
          ),
        )
      }

      const renderFooter = () => {
        if (!run) {
          return h(
            'div',
            { className: 'dsh-obu-footer-row' },
            h(
              'div',
              { className: 'dsh-obu-footer-actions' },
              h(
                Button,
                { variant: 'outline', onClick: handleCloseModal },
                t.cancel,
              ),
              h(
                Button,
                {
                  variant: 'primary',
                  disabled: selectedItems.length === 0 || isRefreshing || otherHostBusy,
                  onClick: () => { void startBatch() },
                },
                fmt(t.startUpdate, { count: selectedItems.length }),
              ),
            ),
          )
        }

        if (run.phase === 'running') {
          return h(
            'div',
            { className: 'dsh-obu-footer-row' },
            h(
              Button,
              {
                variant: 'outline',
                disabled: stopping,
                onClick: () => {
                  stopRequestedRef.current = true
                  setStopping(true)
                },
              },
              stopping ? t.stopping : t.stopRemaining,
            ),
            h(
              'div',
              { className: 'dsh-obu-footer-actions' },
              h(
                Button,
                { variant: 'ghost', onClick: handleCloseModal },
                t.close,
              ),
            ),
          )
        }

        return h(
          'div',
          { className: 'dsh-obu-footer-row' },
          updatable.length > 0
            ? h(
                Button,
                {
                  variant: 'outline',
                  disabled: retryingName !== null,
                  onClick: () => {
                    setRun(null)
                    setStopping(false)
                  },
                },
                t.backToSelect,
              )
            : h('span'),
          h(
            'div',
            { className: 'dsh-obu-footer-actions' },
            h(
              Button,
              {
                variant: 'primary',
                disabled: retryingName !== null,
                onClick: handleCloseModal,
              },
              t.done,
            ),
          ),
        )
      }

      const modal = modalOpen
        ? h(
            Modal,
            {
              open: true,
              onClose: handleCloseModal,
              title: t.modalTitle,
              description: !run
                ? t.modalDesc
                : run.phase === 'running'
                  ? t.modalDescRunning
                  : t.modalDescDone,
              closeLabel: t.close,
              className: 'dsh-obu-modal',
              footer: renderFooter(),
            },
            run ? renderRunBody() : renderSelectionBody(),
          )
        : null

      return [toolbarButton, modal]
    }

    function Overlay({ ctx }) {
      const subscribePanel = useCallback(fn => ctx.layout.panelInfo.subscribe(fn), [ctx])
      const getPanel = useCallback(() => ctx.layout.panelInfo.getSnapshot().activePanelId, [ctx])
      const activePanelId = useSyncExternalStore(subscribePanel, getPanel)

      const subscribeEntry = useCallback(fn => ctx.slots.subscribe('main', fn), [ctx])
      const getEntry = useCallback(
        () => ctx.slots.entries('main').find(item => item?.options?.key === 'plugins'),
        [ctx],
      )
      const entry = useSyncExternalStore(subscribeEntry, getEntry)
      const face = useMemo(() => entry?.inject?.(), [entry])

      if (!face?.hooks?.pluginManager) return null

      return h(BatchUpdaterApp, {
        ctx,
        face,
        active: activePanelId === 'plugins',
      })
    }

    return {
      inject: ['slots', 'layout', 'locale'],
      apply(ctx) {
        ctx.effect(() => {
          let styleEl = document.getElementById(STYLE_ID)
          if (!styleEl) {
            styleEl = document.createElement('style')
            styleEl.id = STYLE_ID
            document.head.append(styleEl)
          }
          styleEl.textContent = CSS
          return () => {
            if (styleEl.isConnected) styleEl.remove()
          }
        }, 'official-batch-updater: styles')

        ctx.effect(
          () =>
            ctx.slots.inject('shell.overlay', () =>
              ctx.slots.register(
                {
                  name: 'shell.overlay',
                  id: OVERLAY_ID,
                },
                () => h(Overlay, { ctx }),
              ),
            ),
          'official-batch-updater: toolbar overlay',
        )
      },
    }
  },
})
