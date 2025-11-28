import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "~/components/ui/popover";
import { Button } from "~/components/ui/button";

export function PopoverExample() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Show Info</Button>
      </PopoverTrigger>
      <PopoverContent className="w-64">
        <p className="text-sm">
          This is a simple popover with extra details or actions.
        </p>
      </PopoverContent>
    </Popover>
  );
}
