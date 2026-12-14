import { ProjectEditorForm } from '@/components/admin/project-editor';
import { EditorialHeading, Text } from '@/components/ui';

export default function NewAdminProjectPage() {
  return (
    <div className="space-y-8">
      <div>
        <EditorialHeading as="h1" scale="display-md">
          Nouveau projet
        </EditorialHeading>
        <Text size="sm" tone="secondary" className="mt-1">
          Renseignez les informations du projet et téléversez vos médias.
        </Text>
      </div>
      <ProjectEditorForm mode="create" />
    </div>
  );
}
