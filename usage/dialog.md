import {
  Dialog,
  DialogTrigger,
  DialogBackdrop,
  DialogContent,
  DialogTitle,
  DialogClose,
} from "@ui-sdk/react/dialog"

<Dialog>
  <DialogTrigger className="eu-btn" data-variant="primary">OPEN</DialogTrigger>
  <DialogBackdrop className="eu-dialog-backdrop" />
  <DialogContent className="eu-dialog">
    <DialogTitle className="eu-dialog-title">Configuration</DialogTitle>
    <DialogClose className="eu-btn">CLOSE</DialogClose>
  </DialogContent>
</Dialog>