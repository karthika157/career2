/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CareerProvider, useCareer } from "./context/CareerContext";
import { Layout } from "./components/Layout";
import { OnboardingModal } from "./components/OnboardingModal";
import { DashboardView } from "./components/modules/DashboardView";
import { DiscoverView } from "./components/modules/DiscoverView";
import { RoadmapView } from "./components/modules/RoadmapView";
import { LearnView } from "./components/modules/LearnView";
import { ProjectsView } from "./components/modules/ProjectsView";
import { OpportunitiesView } from "./components/modules/OpportunitiesView";
import { IdentityView } from "./components/modules/IdentityView";
import { JobsView } from "./components/modules/JobsView";
import { AgentView } from "./components/modules/AgentView";

function ModuleRouter() {
  const { activeModule } = useCareer();

  switch (activeModule) {
    case "dashboard":
      return <DashboardView />;
    case "discover":
      return <DiscoverView />;
    case "roadmap":
      return <RoadmapView />;
    case "learn":
      return <LearnView />;
    case "projects":
      return <ProjectsView />;
    case "opportunities":
      return <OpportunitiesView />;
    case "identity":
      return <IdentityView />;
    case "jobs":
      return <JobsView />;
    case "agent":
      return <AgentView />;
    default:
      return <DashboardView />;
  }
}

export default function App() {
  return (
    <CareerProvider>
      <Layout>
        <ModuleRouter />
      </Layout>
      <OnboardingModal />
    </CareerProvider>
  );
}
