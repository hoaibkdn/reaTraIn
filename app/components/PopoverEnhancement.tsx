import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "~/components/ui/popover";
import { Button } from "~/components/ui/button";

export function PopoverEnhancement() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">User Info</Button>
      </PopoverTrigger>

      <PopoverContent className="w-60">
        <div className="flex items-center space-x-3">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=hoai"
            className="w-10 h-10 rounded-full"
          />
          <div>
            <p className="font-semibold">Sydexa</p>
            <p className="text-sm text-muted-foreground">React nang cao</p>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
