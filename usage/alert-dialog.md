import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogBackdrop,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogClose,
} from "@ui-sdk/react/alert-dialog"

<AlertDialog>
  <AlertDialogTrigger className="eu-btn" data-variant="emergency">
    SEVER CABLE
  </AlertDialogTrigger>
  <AlertDialogBackdrop className="eu-dialog-backdrop" />
  <AlertDialogContent className="eu-dialog" data-variant="emergency">
    <AlertDialogTitle>Confirm action?</AlertDialogTitle>
    <AlertDialogDescription>Drops unit to 05:00 reserve.</AlertDialogDescription>
    <AlertDialogClose className="eu-btn">ABORT</AlertDialogClose>
  </AlertDialogContent>
</AlertDialog>