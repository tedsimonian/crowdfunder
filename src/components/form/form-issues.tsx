import { X } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "~/components/ui/alert";

type FormIssuesProp = {
  issues?: string[];
};

const FormIssues = (props: FormIssuesProp) => {
  const { issues } = props;

  if (!issues || issues.length === 0) {
    return null;
  }

  return (
    <Alert variant="destructive" className="mt-5 border-red-300 bg-red-50">
      <AlertTitle className="mb-2 text-lg font-semibold text-red-800">
        Looks like we have some issues...
      </AlertTitle>
      <AlertDescription>
        <ul className="space-y-2">
          {issues.map((issue, index) => (
            <li key={index} className="flex items-center text-red-600">
              <X className="mr-2 h-5 w-5 flex-shrink-0" />
              <span>{issue}</span>
            </li>
          ))}
        </ul>
      </AlertDescription>
    </Alert>
  );
};

export default FormIssues;
