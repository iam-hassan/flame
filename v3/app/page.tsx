import { notFound } from 'next/navigation';

import { WorkspacePage } from '@/components/workspaces/WorkspacePage';
import { getDefaultWorkspace, listWorkspaces } from '@/db/queries/workspaces';
import { isAuthenticated as _isAuthenticated } from '@/lib/auth';
import { getActiveTheme } from '@/lib/activeTheme';
import { getMergedConfig } from '@/lib/mergedConfig';
import { filterVisibleWorkspaces } from '@/lib/workspaces';

export default async function HomePage() {
  const workspace = getDefaultWorkspace();

  if (workspace === null) {
    notFound();
  }

  const isAuthenticated = await _isAuthenticated();
  const config = getMergedConfig(workspace.id);
  const visibleWorkspaces = filterVisibleWorkspaces(listWorkspaces(), isAuthenticated);
  const activeTheme = await getActiveTheme(workspace.id);

  return (
    <WorkspacePage
      config={config}
      workspace={workspace}
      visibleWorkspaces={visibleWorkspaces}
      activeTheme={activeTheme}
    />
  );
}
